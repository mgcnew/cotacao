-- Execute este arquivo completo no SQL Editor do Supabase antes de usar a nova tela.
-- Orçamentos antigos são preservados: não inventamos uma data comercial retroativa.
begin;

alter table public.purchase_rounds add column budget_date date;
alter table public.purchase_rounds add constraint purchase_round_budget_date_check
  check (budget_date is null or (status = 'completed' and isfinite(budget_date)));
comment on column public.purchase_rounds.budget_date is
  'Data comercial do orçamento encerrado sem gerar pedido; completed_at guarda o encerramento real.';

-- Remove a assinatura antiga para não criar sobrecarga ambígua no PostgREST.
drop function public.rpc_complete_round(uuid, uuid);
create or replace function public.rpc_complete_round(
  p_company_id uuid,
  p_purchase_round_id uuid,
  p_budget_date date default null
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_status text;
  v_grupos integer;
  v_itens integer;
  v_has_orders boolean;
  v_budget_date date;
begin
  perform private.require_permission(p_company_id, 'purchase_round.close');

  select r.status into v_status
  from public.purchase_rounds r
  where r.id = p_purchase_round_id
    and r.company_id = p_company_id
  for update;

  if v_status is null then
    raise exception 'Rodada inexistente';
  end if;
  if v_status = 'completed' then
    return jsonb_build_object('purchase_round_id', p_purchase_round_id, 'status', 'completed');
  end if;
  if v_status <> 'active' then
    raise exception 'Só uma rodada em andamento pode ser concluída';
  end if;

  select exists (
    select 1 from public.orders o
    where o.company_id = p_company_id and o.purchase_round_id = p_purchase_round_id
  ) into v_has_orders;
  if not v_has_orders then
    if p_budget_date is null or not isfinite(p_budget_date) then
      raise exception 'Informe a data do orçamento para encerrar sem pedido';
    end if;
    v_budget_date := p_budget_date;
  elsif p_budget_date is not null then
    raise exception 'Esta cotação já gerou pedido. Atualize a tela para concluir';
  end if;

  -- Concluir encerra o que ficou em aberto. É explícito: a tela diz quantos
  -- itens vão fechar sem compra antes de perguntar.
  update public.quotation_items q
  set commercial_status = 'closed_without_purchase'
  where q.purchase_round_id = p_purchase_round_id
    and q.company_id = p_company_id
    and q.commercial_status = 'open';

  get diagnostics v_itens = row_count;

  update public.purchase_round_groups g
  set status = 'closed'
  where g.purchase_round_id = p_purchase_round_id
    and g.company_id = p_company_id
    and g.status in ('draft', 'open');

  get diagnostics v_grupos = row_count;

  -- Rodada concluída não recebe mais resposta. Enquanto o token vale, o
  -- fornecedor responderia por fora desta transação.
  update public.public_access_tokens t
  set revoked_at = now()
  where t.company_id = p_company_id
    and t.purpose = 'quotation_response'
    and t.revoked_at is null
    and t.round_supplier_id in (
      select rs.id
      from public.round_suppliers rs
      where rs.purchase_round_id = p_purchase_round_id
        and rs.company_id = p_company_id
    );

  update public.purchase_rounds r
  set status = 'completed',
      completed_at = now(),
      budget_date = v_budget_date
  where r.id = p_purchase_round_id
    and r.company_id = p_company_id;

  perform private.emit_domain_event(
    p_company_id,
    'purchase_round.completed',
    'purchase_round',
    p_purchase_round_id,
    jsonb_build_object(
      'budget_date', v_budget_date,
      'groups_closed', v_grupos,
      'items_closed_without_purchase', v_itens
    ),
    'user',
    auth.uid()
  );

  return jsonb_build_object(
    'purchase_round_id', p_purchase_round_id,
    'status', 'completed',
    'budget_date', v_budget_date,
    'groups_closed', v_grupos,
    'items_closed_without_purchase', v_itens
  );
end;
$$;
revoke all on function public.rpc_complete_round(uuid, uuid, date) from public, anon;
grant execute on function public.rpc_complete_round(uuid, uuid, date) to authenticated;

create or replace function private.build_purchase_round_report(
  p_company_id uuid, p_purchase_round_id uuid
) returns jsonb language sql volatile security definer set search_path = '' as $$
  select jsonb_set(
    private.normalize_purchase_round_report_response_labels(
      private.build_purchase_round_report_legacy(p_company_id, p_purchase_round_id)
    ),
    '{round,budgetDate}', coalesce(to_jsonb(pr.budget_date), 'null'::jsonb), true
  )
  from public.purchase_rounds pr
  where pr.company_id = p_company_id and pr.id = p_purchase_round_id;
$$;
revoke all on function private.build_purchase_round_report(uuid, uuid) from public, anon, authenticated;

create or replace view public.v_purchase_round_progress
with (security_invoker = true)
as
  select
    pr.company_id,
    pr.id as purchase_round_id,
    pr.title,
    pr.status,
    count(distinct qi.id) filter (
      where qi.commercial_status <> 'cancelled'
    ) as total_items,
    count(distinct rs.id) as total_suppliers,
    -- Compatibilidade: fornecedor que respondeu ao menos um item.
    count(distinct rs.id) filter (
      where qri.id is not null
    ) as suppliers_completed,
    -- Trabalho ainda aberto: sem resposta ou resposta parcial.
    count(distinct rs.id) filter (
      where coalesce(qr.status, 'not_started') <> 'completed'
    ) as suppliers_pending,
    count(distinct qi.id) filter (
      where qi.commercial_status = 'confirmed'
    ) as items_confirmed,
    count(distinct o.id) as orders_created,
    pr.created_at,
    pr.notes,
    -- Semântica nova e explícita: respondeu todos os itens atribuídos,
    -- incluindo os marcados conscientemente como "não fornece".
    count(distinct rs.id) filter (
      where qr.status = 'completed'
    ) as suppliers_finalized,
    pr.budget_date
  from public.purchase_rounds pr
  left join public.quotation_items qi
    on qi.purchase_round_id = pr.id
   and qi.company_id = pr.company_id
  left join public.round_suppliers rs
    on rs.purchase_round_id = pr.id
   and rs.company_id = pr.company_id
   and rs.removed_at is null
  left join public.quotation_responses qr
    on qr.round_supplier_id = rs.id
   and qr.company_id = rs.company_id
  left join public.quotation_response_items qri
    on qri.quotation_response_id = qr.id
   and qri.company_id = qr.company_id
  left join public.orders o
    on o.purchase_round_id = pr.id
   and o.company_id = pr.company_id
  group by pr.company_id, pr.id, pr.title, pr.notes, pr.status, pr.created_at;


grant select on public.v_purchase_round_progress to authenticated;
notify pgrst, 'reload schema';
commit;
