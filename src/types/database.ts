export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.15";
  };
  public: {
    Tables: {
      price_research_routines: {
        Row: {
          id: string;
          company_id: string;
          name: string;
          weekdays: number[];
          starts_on: string;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          name: string;
          weekdays?: number[];
          starts_on?: string;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          name?: string;
          weekdays?: number[];
          starts_on?: string;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      price_research_items: {
        Row: {
          id: string;
          company_id: string;
          routine_id: string;
          product_id: string;
          quantity: number;
        };
        Insert: {
          id?: string;
          company_id: string;
          routine_id: string;
          product_id: string;
          quantity?: number;
        };
        Update: {
          id?: string;
          company_id?: string;
          routine_id?: string;
          product_id?: string;
          quantity?: number;
        };
        Relationships: [];
      };
      price_research_suppliers: {
        Row: {
          company_id: string;
          routine_id: string;
          supplier_id: string;
        };
        Insert: {
          company_id: string;
          routine_id: string;
          supplier_id: string;
        };
        Update: {
          company_id?: string;
          routine_id?: string;
          supplier_id?: string;
        };
        Relationships: [];
      };
      price_research_snapshots: {
        Row: {
          company_id: string;
          round_id: string;
          captured_at: string;
          data: Json;
        };
        Insert: {
          company_id: string;
          round_id: string;
          captured_at?: string;
          data: Json;
        };
        Update: {
          company_id?: string;
          round_id?: string;
          captured_at?: string;
          data?: Json;
        };
        Relationships: [];
      };
      order_confirmation_reminders: {
        Row: {
          id: string;
          company_id: string;
          order_revision_id: string;
          source_communication_id: string;
          communication_log_id: string | null;
          due_at: string;
          status: string;
          claimed_at: string | null;
          sent_at: string | null;
          error_message: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          company_id: string;
          order_revision_id: string;
          source_communication_id: string;
          communication_log_id?: string | null;
          due_at: string;
          status?: string;
          claimed_at?: string | null;
          sent_at?: string | null;
          error_message?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          company_id?: string;
          order_revision_id?: string;
          source_communication_id?: string;
          communication_log_id?: string | null;
          due_at?: string;
          status?: string;
          claimed_at?: string | null;
          sent_at?: string | null;
          error_message?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      audit_logs: {
        Row: {
          action: string;
          company_id: string;
          created_at: string;
          entity_id: string | null;
          entity_type: string;
          id: string;
          metadata: Json;
          new_data: Json | null;
          old_data: Json | null;
          user_id: string | null;
        };
        Insert: {
          action: string;
          company_id: string;
          created_at?: string;
          entity_id?: string | null;
          entity_type: string;
          id?: string;
          metadata?: Json;
          new_data?: Json | null;
          old_data?: Json | null;
          user_id?: string | null;
        };
        Update: {
          action?: string;
          company_id?: string;
          created_at?: string;
          entity_id?: string | null;
          entity_type?: string;
          id?: string;
          metadata?: Json;
          new_data?: Json | null;
          old_data?: Json | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "audit_logs_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      categories: {
        Row: {
          company_id: string;
          created_at: string;
          description: string | null;
          id: string;
          is_active: boolean;
          name: string;
          parent_id: string | null;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          name: string;
          parent_id?: string | null;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          name?: string;
          parent_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "categories_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "categories_company_id_parent_id_fkey";
            columns: ["company_id", "parent_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      commercial_divergences: {
        Row: {
          agreed_value: Json | null;
          company_id: string;
          created_at: string;
          created_by: string | null;
          financial_impact: number | null;
          id: string;
          order_id: string;
          order_revision_item_id: string;
          realized_value: Json | null;
          receipt_item_id: string;
          resolution_notes: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          status: string;
          supplier_id: string;
          type: string;
          updated_at: string;
        };
        Insert: {
          agreed_value?: Json | null;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          financial_impact?: number | null;
          id?: string;
          order_id: string;
          order_revision_item_id: string;
          realized_value?: Json | null;
          receipt_item_id: string;
          resolution_notes?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
          supplier_id: string;
          type: string;
          updated_at?: string;
        };
        Update: {
          agreed_value?: Json | null;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          financial_impact?: number | null;
          id?: string;
          order_id?: string;
          order_revision_item_id?: string;
          realized_value?: Json | null;
          receipt_item_id?: string;
          resolution_notes?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
          supplier_id?: string;
          type?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "commercial_divergences_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "commercial_divergences_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "v_order_delivery_status";
            referencedColumns: ["company_id", "order_id"];
          },
          {
            foreignKeyName: "commercial_divergences_company_id_order_revision_item_id_fkey";
            columns: ["company_id", "order_revision_item_id"];
            isOneToOne: false;
            referencedRelation: "order_revision_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "commercial_divergences_company_id_receipt_item_id_fkey";
            columns: ["company_id", "receipt_item_id"];
            isOneToOne: false;
            referencedRelation: "receipt_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "commercial_divergences_company_id_receipt_item_id_fkey";
            columns: ["company_id", "receipt_item_id"];
            isOneToOne: false;
            referencedRelation: "v_conversion_history";
            referencedColumns: ["company_id", "receipt_item_id"];
          },
          {
            foreignKeyName: "commercial_divergences_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      communication_logs: {
        Row: {
          channel: string;
          company_id: string;
          created_at: string;
          delivered_at: string | null;
          direction: string;
          error_message: string | null;
          external_message_id: string | null;
          id: string;
          message_body: string | null;
          message_kind: string;
          order_revision_id: string | null;
          provider: string;
          round_supplier_id: string | null;
          sent_at: string | null;
          status: string;
          supplier_contact_id: string | null;
          supplier_id: string;
        };
        Insert: {
          channel: string;
          company_id: string;
          created_at?: string;
          delivered_at?: string | null;
          direction?: string;
          error_message?: string | null;
          external_message_id?: string | null;
          id?: string;
          message_body?: string | null;
          message_kind?: string;
          order_revision_id?: string | null;
          provider: string;
          round_supplier_id?: string | null;
          sent_at?: string | null;
          status: string;
          supplier_contact_id?: string | null;
          supplier_id: string;
        };
        Update: {
          channel?: string;
          company_id?: string;
          created_at?: string;
          delivered_at?: string | null;
          direction?: string;
          error_message?: string | null;
          external_message_id?: string | null;
          id?: string;
          message_body?: string | null;
          message_kind?: string;
          order_revision_id?: string | null;
          provider?: string;
          round_supplier_id?: string | null;
          sent_at?: string | null;
          status?: string;
          supplier_contact_id?: string | null;
          supplier_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "communication_logs_company_id_order_revision_id_fkey";
            columns: ["company_id", "order_revision_id"];
            isOneToOne: false;
            referencedRelation: "order_revisions";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "communication_logs_company_id_round_supplier_id_fkey";
            columns: ["company_id", "round_supplier_id"];
            isOneToOne: false;
            referencedRelation: "round_suppliers";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "communication_logs_company_id_supplier_contact_id_fkey";
            columns: ["company_id", "supplier_contact_id"];
            isOneToOne: false;
            referencedRelation: "supplier_contacts";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "communication_logs_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      whatsapp_connections: {
        Row: {
          company_id: string;
          created_at: string;
          display_name: string;
          id: string;
          instance_name: string;
          last_connected_at: string | null;
          last_error: string | null;
          last_event_at: string | null;
          last_sync_at: string | null;
          phone_number: string | null;
          provider_mode: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          display_name?: string;
          id?: string;
          instance_name: string;
          last_connected_at?: string | null;
          last_error?: string | null;
          last_event_at?: string | null;
          last_sync_at?: string | null;
          phone_number?: string | null;
          provider_mode?: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          display_name?: string;
          id?: string;
          instance_name?: string;
          last_connected_at?: string | null;
          last_error?: string | null;
          last_event_at?: string | null;
          last_sync_at?: string | null;
          phone_number?: string | null;
          provider_mode?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "whatsapp_connections_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      whatsapp_message_templates: {
        Row: {
          body: string;
          company_id: string;
          created_at: string;
          id: string;
          kind: string;
          updated_at: string;
        };
        Insert: {
          body: string;
          company_id: string;
          created_at?: string;
          id?: string;
          kind: string;
          updated_at?: string;
        };
        Update: {
          body?: string;
          company_id?: string;
          created_at?: string;
          id?: string;
          kind?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "whatsapp_message_templates_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      whatsapp_conversations: {
        Row: {
          assigned_user_id: string | null;
          awaiting_side: string | null;
          company_id: string;
          connection_id: string;
          created_at: string;
          display_name: string | null;
          id: string;
          inbox_category: string;
          categorized_at: string | null;
          last_direction: string | null;
          last_message_at: string | null;
          last_message_preview: string | null;
          normalized_phone: string | null;
          order_id: string | null;
          purchase_round_id: string | null;
          remote_jid: string;
          status: string;
          supplier_contact_id: string | null;
          supplier_id: string | null;
          unread_count: number;
          updated_at: string;
        };
        Insert: {
          assigned_user_id?: string | null;
          awaiting_side?: string | null;
          company_id: string;
          connection_id: string;
          created_at?: string;
          display_name?: string | null;
          id?: string;
          inbox_category?: string;
          categorized_at?: string | null;
          last_direction?: string | null;
          last_message_at?: string | null;
          last_message_preview?: string | null;
          normalized_phone?: string | null;
          order_id?: string | null;
          purchase_round_id?: string | null;
          remote_jid: string;
          status?: string;
          supplier_contact_id?: string | null;
          supplier_id?: string | null;
          unread_count?: number;
          updated_at?: string;
        };
        Update: {
          assigned_user_id?: string | null;
          awaiting_side?: string | null;
          company_id?: string;
          connection_id?: string;
          created_at?: string;
          display_name?: string | null;
          id?: string;
          inbox_category?: string;
          categorized_at?: string | null;
          last_direction?: string | null;
          last_message_at?: string | null;
          last_message_preview?: string | null;
          normalized_phone?: string | null;
          order_id?: string | null;
          purchase_round_id?: string | null;
          remote_jid?: string;
          status?: string;
          supplier_contact_id?: string | null;
          supplier_id?: string | null;
          unread_count?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "whatsapp_conversations_company_id_connection_id_fkey";
            columns: ["company_id", "connection_id"];
            isOneToOne: false;
            referencedRelation: "whatsapp_connections";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "whatsapp_conversations_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "whatsapp_conversations_company_id_supplier_contact_id_fkey";
            columns: ["company_id", "supplier_contact_id"];
            isOneToOne: false;
            referencedRelation: "supplier_contacts";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "whatsapp_conversations_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "purchase_rounds";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "whatsapp_conversations_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      whatsapp_messages: {
        Row: {
          body: string | null;
          company_id: string;
          connection_id: string;
          conversation_id: string;
          created_at: string;
          delivered_at: string | null;
          direction: string;
          error_message: string | null;
          external_message_id: string | null;
          id: string;
          media_file_name: string | null;
          media_mime_type: string | null;
          media_path: string | null;
          message_type: string;
          occurred_at: string;
          raw_payload: Json;
          read_at: string | null;
          reply_to_external_id: string | null;
          sender_user_id: string | null;
          sent_at: string | null;
          status: string;
          updated_at: string;
        };
        Insert: {
          body?: string | null;
          company_id: string;
          connection_id: string;
          conversation_id: string;
          created_at?: string;
          delivered_at?: string | null;
          direction: string;
          error_message?: string | null;
          external_message_id?: string | null;
          id?: string;
          media_file_name?: string | null;
          media_mime_type?: string | null;
          media_path?: string | null;
          message_type?: string;
          occurred_at?: string;
          raw_payload?: Json;
          read_at?: string | null;
          reply_to_external_id?: string | null;
          sender_user_id?: string | null;
          sent_at?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          body?: string | null;
          company_id?: string;
          connection_id?: string;
          conversation_id?: string;
          created_at?: string;
          delivered_at?: string | null;
          direction?: string;
          error_message?: string | null;
          external_message_id?: string | null;
          id?: string;
          media_file_name?: string | null;
          media_mime_type?: string | null;
          media_path?: string | null;
          message_type?: string;
          occurred_at?: string;
          raw_payload?: Json;
          read_at?: string | null;
          reply_to_external_id?: string | null;
          sender_user_id?: string | null;
          sent_at?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_company_id_connection_id_fkey";
            columns: ["company_id", "connection_id"];
            isOneToOne: false;
            referencedRelation: "whatsapp_connections";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "whatsapp_messages_company_id_conversation_id_fkey";
            columns: ["company_id", "conversation_id"];
            isOneToOne: false;
            referencedRelation: "whatsapp_conversations";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      whatsapp_webhook_events: {
        Row: {
          company_id: string;
          connection_id: string;
          error_message: string | null;
          event_type: string;
          id: string;
          payload: Json;
          processed_at: string | null;
          provider_event_key: string;
          received_at: string;
          status: string;
        };
        Insert: {
          company_id: string;
          connection_id: string;
          error_message?: string | null;
          event_type: string;
          id?: string;
          payload: Json;
          processed_at?: string | null;
          provider_event_key: string;
          received_at?: string;
          status?: string;
        };
        Update: {
          company_id?: string;
          connection_id?: string;
          error_message?: string | null;
          event_type?: string;
          id?: string;
          payload?: Json;
          processed_at?: string | null;
          provider_event_key?: string;
          received_at?: string;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "whatsapp_webhook_events_company_id_connection_id_fkey";
            columns: ["company_id", "connection_id"];
            isOneToOne: false;
            referencedRelation: "whatsapp_connections";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      companies: {
        Row: {
          created_at: string;
          currency_code: string;
          document_number: string | null;
          id: string;
          legal_name: string | null;
          logo_path: string | null;
          name: string;
          status: string;
          timezone: string;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          currency_code?: string;
          document_number?: string | null;
          id?: string;
          legal_name?: string | null;
          logo_path?: string | null;
          name: string;
          status?: string;
          timezone?: string;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          currency_code?: string;
          document_number?: string | null;
          id?: string;
          legal_name?: string | null;
          logo_path?: string | null;
          name?: string;
          status?: string;
          timezone?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      company_members: {
        Row: {
          company_id: string;
          created_at: string;
          id: string;
          joined_at: string | null;
          role_id: string;
          status: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          id?: string;
          joined_at?: string | null;
          role_id: string;
          status?: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          id?: string;
          joined_at?: string | null;
          role_id?: string;
          status?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "company_members_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "company_members_company_id_role_id_fkey";
            columns: ["company_id", "role_id"];
            isOneToOne: false;
            referencedRelation: "roles";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      demand_calendar_events: {
        Row: {
          adjustment_percent: number;
          category_id: string | null;
          company_id: string;
          created_at: string;
          created_by: string | null;
          end_date: string;
          event_type: string;
          id: string;
          is_active: boolean;
          name: string;
          notes: string | null;
          product_id: string | null;
          recurrence: string;
          recurrence_until: string | null;
          scope: string;
          start_date: string;
          updated_at: string;
        };
        Insert: {
          adjustment_percent: number;
          category_id?: string | null;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          end_date: string;
          event_type: string;
          id?: string;
          is_active?: boolean;
          name: string;
          notes?: string | null;
          product_id?: string | null;
          recurrence?: string;
          recurrence_until?: string | null;
          scope?: string;
          start_date: string;
          updated_at?: string;
        };
        Update: {
          adjustment_percent?: number;
          category_id?: string | null;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          end_date?: string;
          event_type?: string;
          id?: string;
          is_active?: boolean;
          name?: string;
          notes?: string | null;
          product_id?: string | null;
          recurrence?: string;
          recurrence_until?: string | null;
          scope?: string;
          start_date?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "demand_calendar_events_company_id_category_id_fkey";
            columns: ["company_id", "category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "demand_calendar_events_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      domain_events: {
        Row: {
          actor_supplier_id: string | null;
          actor_type: string;
          actor_user_id: string | null;
          aggregate_id: string;
          aggregate_type: string;
          company_id: string;
          created_at: string;
          event_type: string;
          id: string;
          occurred_at: string;
          payload: Json;
        };
        Insert: {
          actor_supplier_id?: string | null;
          actor_type: string;
          actor_user_id?: string | null;
          aggregate_id: string;
          aggregate_type: string;
          company_id: string;
          created_at?: string;
          event_type: string;
          id?: string;
          occurred_at?: string;
          payload?: Json;
        };
        Update: {
          actor_supplier_id?: string | null;
          actor_type?: string;
          actor_user_id?: string | null;
          aggregate_id?: string;
          aggregate_type?: string;
          company_id?: string;
          created_at?: string;
          event_type?: string;
          id?: string;
          occurred_at?: string;
          payload?: Json;
        };
        Relationships: [
          {
            foreignKeyName: "domain_events_company_id_actor_supplier_id_fkey";
            columns: ["company_id", "actor_supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "domain_events_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      member_permission_overrides: {
        Row: {
          company_member_id: string;
          created_at: string;
          effect: string;
          id: string;
          permission_id: string;
        };
        Insert: {
          company_member_id: string;
          created_at?: string;
          effect: string;
          id?: string;
          permission_id: string;
        };
        Update: {
          company_member_id?: string;
          created_at?: string;
          effect?: string;
          id?: string;
          permission_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "member_permission_overrides_company_member_id_fkey";
            columns: ["company_member_id"];
            isOneToOne: false;
            referencedRelation: "company_members";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "member_permission_overrides_permission_id_fkey";
            columns: ["permission_id"];
            isOneToOne: false;
            referencedRelation: "permissions";
            referencedColumns: ["id"];
          },
        ];
      };
      negotiation_reference_request_items: {
        Row: {
          company_id: string;
          created_at: string;
          id: string;
          pricing_unit_snapshot: string;
          product_name_snapshot: string;
          purchase_unit_snapshot: string;
          quotation_response_item_id: string;
          reference_kind: string;
          reference_price: number;
          reference_unit_snapshot: string;
          request_id: string;
          requested_quantity_snapshot: number;
          submitted_at: string | null;
          submitted_price: number | null;
          supplier_price_snapshot: number;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          id?: string;
          pricing_unit_snapshot: string;
          product_name_snapshot: string;
          purchase_unit_snapshot: string;
          quotation_response_item_id: string;
          reference_kind: string;
          reference_price: number;
          reference_unit_snapshot: string;
          request_id: string;
          requested_quantity_snapshot: number;
          submitted_at?: string | null;
          submitted_price?: number | null;
          supplier_price_snapshot: number;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          id?: string;
          pricing_unit_snapshot?: string;
          product_name_snapshot?: string;
          purchase_unit_snapshot?: string;
          quotation_response_item_id?: string;
          reference_kind?: string;
          reference_price?: number;
          reference_unit_snapshot?: string;
          request_id?: string;
          requested_quantity_snapshot?: number;
          submitted_at?: string | null;
          submitted_price?: number | null;
          supplier_price_snapshot?: number;
        };
        Relationships: [];
      };
      negotiation_reference_requests: {
        Row: {
          company_id: string;
          completed_at: string | null;
          created_at: string;
          created_by: string | null;
          expires_at: string;
          first_accessed_at: string | null;
          id: string;
          purchase_round_id: string;
          revoked_at: string | null;
          round_supplier_id: string;
          status: string;
          supplier_id: string;
          token_hash: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          expires_at: string;
          first_accessed_at?: string | null;
          id?: string;
          purchase_round_id: string;
          revoked_at?: string | null;
          round_supplier_id: string;
          status?: string;
          supplier_id: string;
          token_hash: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          expires_at?: string;
          first_accessed_at?: string | null;
          id?: string;
          purchase_round_id?: string;
          revoked_at?: string | null;
          round_supplier_id?: string;
          status?: string;
          supplier_id?: string;
          token_hash?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      negotiations: {
        Row: {
          channel: string;
          company_id: string;
          created_at: string;
          id: string;
          negotiated_by: string | null;
          new_price: number;
          notes: string | null;
          previous_price: number;
          quotation_response_item_id: string;
        };
        Insert: {
          channel: string;
          company_id: string;
          created_at?: string;
          id?: string;
          negotiated_by?: string | null;
          new_price: number;
          notes?: string | null;
          previous_price: number;
          quotation_response_item_id: string;
        };
        Update: {
          channel?: string;
          company_id?: string;
          created_at?: string;
          id?: string;
          negotiated_by?: string | null;
          new_price?: number;
          notes?: string | null;
          previous_price?: number;
          quotation_response_item_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "negotiations_company_id_quotation_response_item_id_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "quotation_response_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "negotiations_company_id_quotation_response_item_id_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "v_current_response_prices";
            referencedColumns: ["company_id", "quotation_response_item_id"];
          },
        ];
      };
      notifications: {
        Row: {
          action_url: string | null;
          company_id: string;
          created_at: string;
          id: string;
          message: string | null;
          metadata: Json;
          priority: string;
          read_at: string | null;
          resource_id: string | null;
          resource_type: string | null;
          title: string;
          type: string;
          user_id: string;
        };
        Insert: {
          action_url?: string | null;
          company_id: string;
          created_at?: string;
          id?: string;
          message?: string | null;
          metadata?: Json;
          priority?: string;
          read_at?: string | null;
          resource_id?: string | null;
          resource_type?: string | null;
          title: string;
          type: string;
          user_id: string;
        };
        Update: {
          action_url?: string | null;
          company_id?: string;
          created_at?: string;
          id?: string;
          message?: string | null;
          metadata?: Json;
          priority?: string;
          read_at?: string | null;
          resource_id?: string | null;
          resource_type?: string | null;
          title?: string;
          type?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      order_divergences: {
        Row: {
          company_id: string;
          created_at: string;
          current_value: Json | null;
          id: string;
          notes: string | null;
          order_id: string;
          order_revision_id: string;
          order_revision_item_id: string | null;
          proposed_value: Json | null;
          resolved_at: string | null;
          resolved_by: string | null;
          status: string;
          type: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          current_value?: Json | null;
          id?: string;
          notes?: string | null;
          order_id: string;
          order_revision_id: string;
          order_revision_item_id?: string | null;
          proposed_value?: Json | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
          type: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          current_value?: Json | null;
          id?: string;
          notes?: string | null;
          order_id?: string;
          order_revision_id?: string;
          order_revision_item_id?: string | null;
          proposed_value?: Json | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
          type?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "order_divergences_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_divergences_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "v_order_delivery_status";
            referencedColumns: ["company_id", "order_id"];
          },
          {
            foreignKeyName: "order_divergences_company_id_order_revision_id_fkey";
            columns: ["company_id", "order_revision_id"];
            isOneToOne: false;
            referencedRelation: "order_revisions";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_divergences_company_id_order_revision_item_id_fkey";
            columns: ["company_id", "order_revision_item_id"];
            isOneToOne: false;
            referencedRelation: "order_revision_items";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      order_revision_items: {
        Row: {
          agreed_price: number | null;
          company_id: string;
          comparison_unit_id: string | null;
          created_at: string;
          estimated_pricing_quantity: number | null;
          estimated_pricing_source: string | null;
          form_base_quantity: number | null;
          form_unit_quantity: number | null;
          id: string;
          notes: string | null;
          order_revision_id: string;
          pricing_unit_id: string;
          product_id: string;
          product_name_snapshot: string;
          purchase_allocation_id: string | null;
          purchase_form_id: string | null;
          purchase_unit_id: string;
          requested_quantity: number;
        };
        Insert: {
          agreed_price: number | null;
          company_id: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          estimated_pricing_quantity?: number | null;
          estimated_pricing_source?: string | null;
          form_base_quantity?: number | null;
          form_unit_quantity?: number | null;
          id?: string;
          notes?: string | null;
          order_revision_id: string;
          pricing_unit_id: string;
          product_id: string;
          product_name_snapshot: string;
          purchase_allocation_id?: string | null;
          purchase_form_id?: string | null;
          purchase_unit_id: string;
          requested_quantity: number;
        };
        Update: {
          agreed_price?: number | null;
          company_id?: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          estimated_pricing_quantity?: number | null;
          estimated_pricing_source?: string | null;
          form_base_quantity?: number | null;
          form_unit_quantity?: number | null;
          id?: string;
          notes?: string | null;
          order_revision_id?: string;
          pricing_unit_id?: string;
          product_id?: string;
          product_name_snapshot?: string;
          purchase_allocation_id?: string | null;
          purchase_form_id?: string | null;
          purchase_unit_id?: string;
          requested_quantity?: number;
        };
        Relationships: [
          {
            foreignKeyName: "order_revision_items_company_id_comparison_unit_id_fkey";
            columns: ["company_id", "comparison_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_revision_items_company_id_order_revision_id_fkey";
            columns: ["company_id", "order_revision_id"];
            isOneToOne: false;
            referencedRelation: "order_revisions";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_revision_items_company_id_pricing_unit_id_fkey";
            columns: ["company_id", "pricing_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_revision_items_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_revision_items_company_id_purchase_allocation_id_fkey";
            columns: ["company_id", "purchase_allocation_id"];
            isOneToOne: false;
            referencedRelation: "purchase_allocations";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_revision_items_company_id_purchase_unit_id_fkey";
            columns: ["company_id", "purchase_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      order_revisions: {
        Row: {
          company_id: string;
          confirmation_channel: string | null;
          confirmation_notes: string | null;
          confirmation_source: string | null;
          confirmed_at: string | null;
          confirmed_by: string | null;
          created_at: string;
          created_by: string | null;
          delivery_due_date: string | null;
          id: string;
          order_id: string;
          revision_number: number;
          sent_at: string | null;
          status: string;
        };
        Insert: {
          company_id: string;
          confirmation_channel?: string | null;
          confirmation_notes?: string | null;
          confirmation_source?: string | null;
          confirmed_at?: string | null;
          confirmed_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          delivery_due_date?: string | null;
          id?: string;
          order_id: string;
          revision_number: number;
          sent_at?: string | null;
          status?: string;
        };
        Update: {
          company_id?: string;
          confirmation_channel?: string | null;
          confirmation_notes?: string | null;
          confirmation_source?: string | null;
          confirmed_at?: string | null;
          confirmed_by?: string | null;
          created_at?: string;
          created_by?: string | null;
          delivery_due_date?: string | null;
          id?: string;
          order_id?: string;
          revision_number?: number;
          sent_at?: string | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "order_revisions_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "order_revisions_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "v_order_delivery_status";
            referencedColumns: ["company_id", "order_id"];
          },
        ];
      };
      orders: {
        Row: {
          cancelled_at: string | null;
          company_id: string;
          completed_at: string | null;
          created_at: string;
          created_by: string | null;
          current_revision_id: string | null;
          id: string;
          order_number: number;
          origin: string;
          purchase_round_id: string | null;
          status: string;
          supplier_id: string;
          updated_at: string;
        };
        Insert: {
          cancelled_at?: string | null;
          company_id: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          current_revision_id?: string | null;
          id?: string;
          order_number?: never;
          origin: string;
          purchase_round_id?: string | null;
          status?: string;
          supplier_id: string;
          updated_at?: string;
        };
        Update: {
          cancelled_at?: string | null;
          company_id?: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          current_revision_id?: string | null;
          id?: string;
          order_number?: never;
          origin?: string;
          purchase_round_id?: string | null;
          status?: string;
          supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "orders_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "purchase_rounds";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "orders_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "v_purchase_round_progress";
            referencedColumns: ["company_id", "purchase_round_id"];
          },
          {
            foreignKeyName: "orders_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "orders_current_revision_fk";
            columns: ["company_id", "current_revision_id"];
            isOneToOne: false;
            referencedRelation: "order_revisions";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      permissions: {
        Row: {
          action: string;
          created_at: string;
          description: string | null;
          id: string;
          key: string;
          module: string;
        };
        Insert: {
          action: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          key: string;
          module: string;
        };
        Update: {
          action?: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          key?: string;
          module?: string;
        };
        Relationships: [];
      };
      personal_notes: {
        Row: {
          body: string | null;
          checklist: Json;
          company_id: string;
          created_at: string;
          done_at: string | null;
          due_date: string | null;
          id: string;
          label: string | null;
          link_id: string | null;
          link_kind: string | null;
          pinned: boolean;
          title: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          body?: string | null;
          checklist?: Json;
          company_id: string;
          created_at?: string;
          done_at?: string | null;
          due_date?: string | null;
          id?: string;
          label?: string | null;
          link_id?: string | null;
          link_kind?: string | null;
          pinned?: boolean;
          title?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Update: {
          body?: string | null;
          checklist?: Json;
          company_id?: string;
          created_at?: string;
          done_at?: string | null;
          due_date?: string | null;
          id?: string;
          label?: string | null;
          link_id?: string | null;
          link_kind?: string | null;
          pinned?: boolean;
          title?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      product_attribute_definitions: {
        Row: {
          category_id: string | null;
          company_id: string;
          created_at: string;
          data_type: string;
          id: string;
          is_active: boolean;
          is_conversion_factor: boolean;
          is_required: boolean;
          key: string;
          name: string;
          product_id: string | null;
          sort_order: number;
          unit_id: string | null;
          updated_at: string;
        };
        Insert: {
          category_id?: string | null;
          company_id: string;
          created_at?: string;
          data_type: string;
          id?: string;
          is_active?: boolean;
          is_conversion_factor?: boolean;
          is_required?: boolean;
          key: string;
          name: string;
          product_id?: string | null;
          sort_order?: number;
          unit_id?: string | null;
          updated_at?: string;
        };
        Update: {
          category_id?: string | null;
          company_id?: string;
          created_at?: string;
          data_type?: string;
          id?: string;
          is_active?: boolean;
          is_conversion_factor?: boolean;
          is_required?: boolean;
          key?: string;
          name?: string;
          product_id?: string | null;
          sort_order?: number;
          unit_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_attribute_definitions_company_id_category_id_fkey";
            columns: ["company_id", "category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_attribute_definitions_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "product_attribute_definitions_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_attribute_definitions_company_id_unit_id_fkey";
            columns: ["company_id", "unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      product_attribute_values: {
        Row: {
          attribute_definition_id: string;
          company_id: string;
          created_at: string;
          id: string;
          product_id: string;
          updated_at: string;
          value_boolean: boolean | null;
          value_numeric: number | null;
          value_text: string | null;
        };
        Insert: {
          attribute_definition_id: string;
          company_id: string;
          created_at?: string;
          id?: string;
          product_id: string;
          updated_at?: string;
          value_boolean?: boolean | null;
          value_numeric?: number | null;
          value_text?: string | null;
        };
        Update: {
          attribute_definition_id?: string;
          company_id?: string;
          created_at?: string;
          id?: string;
          product_id?: string;
          updated_at?: string;
          value_boolean?: boolean | null;
          value_numeric?: number | null;
          value_text?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "product_attribute_values_company_id_attribute_definition_i_fkey";
            columns: ["company_id", "attribute_definition_id"];
            isOneToOne: false;
            referencedRelation: "product_attribute_definitions";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_attribute_values_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "product_attribute_values_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      product_barcodes: {
        Row: {
          code: string;
          company_id: string;
          created_at: string;
          id: string;
          is_active: boolean;
          is_primary: boolean;
          label: string | null;
          product_id: string;
          updated_at: string;
        };
        Insert: {
          code: string;
          company_id: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          label?: string | null;
          product_id: string;
          updated_at?: string;
        };
        Update: {
          code?: string;
          company_id?: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          label?: string | null;
          product_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_barcodes_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      product_purchase_forms: {
        Row: {
          base_quantity: number;
          base_unit_id: string;
          company_id: string;
          created_at: string;
          created_by: string | null;
          id: string;
          product_id: string;
          unit_id: string;
          unit_quantity: number;
          updated_at: string;
        };
        Insert: {
          base_quantity: number;
          base_unit_id: string;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          product_id: string;
          unit_id: string;
          unit_quantity?: number;
          updated_at?: string;
        };
        Update: {
          base_quantity?: number;
          base_unit_id?: string;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          product_id?: string;
          unit_id?: string;
          unit_quantity?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_purchase_forms_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_purchase_forms_company_id_unit_id_fkey";
            columns: ["company_id", "unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_purchase_forms_company_id_base_unit_id_fkey";
            columns: ["company_id", "base_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      product_import_batches: {
        Row: {
          company_id: string;
          completed_at: string | null;
          created_at: string;
          created_by: string | null;
          file_name: string;
          id: string;
          sheet_name: string | null;
          status: string;
          total_rows: number;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          file_name: string;
          id?: string;
          sheet_name?: string | null;
          status?: string;
          total_rows?: number;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          file_name?: string;
          id?: string;
          sheet_name?: string | null;
          status?: string;
          total_rows?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_import_batches_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      product_import_items: {
        Row: {
          barcode: string | null;
          batch_id: string;
          category_id: string | null;
          company_id: string;
          comparison_unit_id: string | null;
          created_at: string;
          duplicate_product_id: string | null;
          error_message: string | null;
          id: string;
          imported_product_id: string | null;
          issues: string[];
          normalized_name: string;
          pricing_unit_id: string | null;
          proposed_name: string;
          purchase_unit_id: string | null;
          purpose: string;
          raw_barcode: string | null;
          raw_name: string;
          source_category: string;
          source_code: string | null;
          source_row: number;
          status: string;
          updated_at: string;
        };
        Insert: {
          barcode?: string | null;
          batch_id: string;
          category_id?: string | null;
          company_id: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          duplicate_product_id?: string | null;
          error_message?: string | null;
          id?: string;
          imported_product_id?: string | null;
          issues?: string[];
          normalized_name?: never;
          pricing_unit_id?: string | null;
          proposed_name: string;
          purchase_unit_id?: string | null;
          purpose?: string;
          raw_barcode?: string | null;
          raw_name: string;
          source_category: string;
          source_code?: string | null;
          source_row: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          barcode?: string | null;
          batch_id?: string;
          category_id?: string | null;
          company_id?: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          duplicate_product_id?: string | null;
          error_message?: string | null;
          id?: string;
          imported_product_id?: string | null;
          issues?: string[];
          normalized_name?: never;
          pricing_unit_id?: string | null;
          proposed_name?: string;
          purchase_unit_id?: string | null;
          purpose?: string;
          raw_barcode?: string | null;
          raw_name?: string;
          source_category?: string;
          source_code?: string | null;
          source_row?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_import_items_company_id_batch_id_fkey";
            columns: ["company_id", "batch_id"];
            isOneToOne: false;
            referencedRelation: "product_import_batches";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_import_items_company_id_category_id_fkey";
            columns: ["company_id", "category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_import_items_company_id_duplicate_product_id_fkey";
            columns: ["company_id", "duplicate_product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "product_import_items_company_id_imported_product_id_fkey";
            columns: ["company_id", "imported_product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      product_import_mappings: {
        Row: {
          batch_id: string;
          category_id: string | null;
          company_id: string;
          comparison_unit_id: string | null;
          confirmed_at: string | null;
          created_at: string;
          id: string;
          pricing_unit_id: string | null;
          purchase_unit_id: string | null;
          source_category: string;
          updated_at: string;
        };
        Insert: {
          batch_id: string;
          category_id?: string | null;
          company_id: string;
          comparison_unit_id?: string | null;
          confirmed_at?: string | null;
          created_at?: string;
          id?: string;
          pricing_unit_id?: string | null;
          purchase_unit_id?: string | null;
          source_category: string;
          updated_at?: string;
        };
        Update: {
          batch_id?: string;
          category_id?: string | null;
          company_id?: string;
          comparison_unit_id?: string | null;
          confirmed_at?: string | null;
          created_at?: string;
          id?: string;
          pricing_unit_id?: string | null;
          purchase_unit_id?: string | null;
          source_category?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_import_mappings_company_id_batch_id_fkey";
            columns: ["company_id", "batch_id"];
            isOneToOne: false;
            referencedRelation: "product_import_batches";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      products: {
        Row: {
          category_id: string;
          company_id: string;
          comparison_unit_id: string | null;
          created_at: string;
          description: string | null;
          id: string;
          is_active: boolean;
          name: string;
          normalized_name: string;
          photo_path: string | null;
          pricing_unit_id: string;
          purchase_unit_id: string;
          purpose: string;
          updated_at: string;
        };
        Insert: {
          category_id: string;
          company_id: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          name: string;
          normalized_name?: never;
          photo_path?: string | null;
          pricing_unit_id: string;
          purchase_unit_id: string;
          purpose?: string;
          updated_at?: string;
        };
        Update: {
          category_id?: string;
          company_id?: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          name?: string;
          normalized_name?: never;
          photo_path?: string | null;
          pricing_unit_id?: string;
          purchase_unit_id?: string;
          purpose?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "products_company_id_category_id_fkey";
            columns: ["company_id", "category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "products_company_id_comparison_unit_id_fkey";
            columns: ["company_id", "comparison_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "products_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "products_company_id_pricing_unit_id_fkey";
            columns: ["company_id", "pricing_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "products_company_id_purchase_unit_id_fkey";
            columns: ["company_id", "purchase_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_path: string | null;
          created_at: string;
          full_name: string | null;
          id: string;
          phone: string | null;
          updated_at: string;
        };
        Insert: {
          avatar_path?: string | null;
          created_at?: string;
          full_name?: string | null;
          id: string;
          phone?: string | null;
          updated_at?: string;
        };
        Update: {
          avatar_path?: string | null;
          created_at?: string;
          full_name?: string | null;
          id?: string;
          phone?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      public_access_tokens: {
        Row: {
          company_id: string;
          created_at: string;
          expires_at: string | null;
          id: string;
          last_accessed_at: string | null;
          order_revision_id: string | null;
          purpose: string;
          revoked_at: string | null;
          round_supplier_id: string | null;
          supplier_id: string;
          token_hash: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          expires_at?: string | null;
          id?: string;
          last_accessed_at?: string | null;
          order_revision_id?: string | null;
          purpose: string;
          revoked_at?: string | null;
          round_supplier_id?: string | null;
          supplier_id: string;
          token_hash: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          expires_at?: string | null;
          id?: string;
          last_accessed_at?: string | null;
          order_revision_id?: string | null;
          purpose?: string;
          revoked_at?: string | null;
          round_supplier_id?: string | null;
          supplier_id?: string;
          token_hash?: string;
        };
        Relationships: [
          {
            foreignKeyName: "public_access_tokens_company_id_order_revision_id_fkey";
            columns: ["company_id", "order_revision_id"];
            isOneToOne: false;
            referencedRelation: "order_revisions";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "public_access_tokens_company_id_round_supplier_id_fkey";
            columns: ["company_id", "round_supplier_id"];
            isOneToOne: false;
            referencedRelation: "round_suppliers";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "public_access_tokens_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      receiving_display_links: {
        Row: {
          company_id: string;
          created_at: string;
          created_by: string | null;
          id: string;
          last_accessed_at: string | null;
          revoked_at: string | null;
          token_hash: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          last_accessed_at?: string | null;
          revoked_at?: string | null;
          token_hash: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          last_accessed_at?: string | null;
          revoked_at?: string | null;
          token_hash?: string;
        };
        Relationships: [
          {
            foreignKeyName: "receiving_display_links_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      purchase_allocations: {
        Row: {
          allocated_by: string | null;
          allocated_quantity: number;
          benchmark_price_at_decision: number | null;
          company_id: string;
          created_at: string;
          decision_notes: string | null;
          decision_reason: string | null;
          estimated_pricing_quantity: number | null;
          estimated_pricing_source: string | null;
          id: string;
          packaging_benchmark_unit_price: number | null;
          packaging_choice_result_estimated: number | null;
          packaging_comparison_quantity: number | null;
          packaging_selected_unit_price: number | null;
          purchase_round_id: string;
          quotation_item_id: string;
          quotation_response_item_id: string;
          selected_price: number;
          status: string;
          supplier_id: string;
          updated_at: string;
        };
        Insert: {
          allocated_by?: string | null;
          allocated_quantity: number;
          benchmark_price_at_decision?: number | null;
          company_id: string;
          created_at?: string;
          decision_notes?: string | null;
          decision_reason?: string | null;
          estimated_pricing_quantity?: number | null;
          estimated_pricing_source?: string | null;
          id?: string;
          packaging_benchmark_unit_price?: number | null;
          packaging_choice_result_estimated?: number | null;
          packaging_comparison_quantity?: number | null;
          packaging_selected_unit_price?: number | null;
          purchase_round_id: string;
          quotation_item_id: string;
          quotation_response_item_id: string;
          selected_price: number;
          status?: string;
          supplier_id: string;
          updated_at?: string;
        };
        Update: {
          allocated_by?: string | null;
          allocated_quantity?: number;
          benchmark_price_at_decision?: number | null;
          company_id?: string;
          created_at?: string;
          decision_notes?: string | null;
          decision_reason?: string | null;
          estimated_pricing_quantity?: number | null;
          estimated_pricing_source?: string | null;
          id?: string;
          packaging_benchmark_unit_price?: number | null;
          packaging_choice_result_estimated?: number | null;
          packaging_comparison_quantity?: number | null;
          packaging_selected_unit_price?: number | null;
          purchase_round_id?: string;
          quotation_item_id?: string;
          quotation_response_item_id?: string;
          selected_price?: number;
          status?: string;
          supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "purchase_allocations_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "purchase_rounds";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "purchase_allocations_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "v_purchase_round_progress";
            referencedColumns: ["company_id", "purchase_round_id"];
          },
          {
            foreignKeyName: "purchase_allocations_company_id_quotation_item_id_fkey";
            columns: ["company_id", "quotation_item_id"];
            isOneToOne: false;
            referencedRelation: "quotation_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "purchase_allocations_company_id_quotation_response_item_id_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "quotation_response_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "purchase_allocations_company_id_quotation_response_item_id_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "v_current_response_prices";
            referencedColumns: ["company_id", "quotation_response_item_id"];
          },
          {
            foreignKeyName: "purchase_allocations_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      purchase_assistant_digest_runs: {
        Row: {
          company_id: string;
          created_at: string;
          digest_date: string;
          id: string;
          overdue_schedule_count: number;
          schedule_count: number;
          suggestion_count: number;
          user_id: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          digest_date: string;
          id?: string;
          overdue_schedule_count?: number;
          schedule_count?: number;
          suggestion_count?: number;
          user_id: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          digest_date?: string;
          id?: string;
          overdue_schedule_count?: number;
          schedule_count?: number;
          suggestion_count?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "purchase_assistant_digest_runs_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      purchase_round_groups: {
        Row: {
          company_id: string;
          created_at: string;
          id: string;
          name: string;
          purchase_round_id: string;
          sort_order: number;
          status: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          id?: string;
          name: string;
          purchase_round_id: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          id?: string;
          name?: string;
          purchase_round_id?: string;
          sort_order?: number;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "purchase_round_groups_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "purchase_rounds";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "purchase_round_groups_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "v_purchase_round_progress";
            referencedColumns: ["company_id", "purchase_round_id"];
          },
        ];
      };
      purchase_round_report_snapshots: {
        Row: {
          company_id: string;
          generated_at: string;
          generated_by: string | null;
          id: string;
          purchase_round_id: string;
          report_data: Json;
          schema_version: number;
        };
        Insert: {
          company_id: string;
          generated_at?: string;
          generated_by?: string | null;
          id?: string;
          purchase_round_id: string;
          report_data: Json;
          schema_version?: number;
        };
        Update: {
          company_id?: string;
          generated_at?: string;
          generated_by?: string | null;
          id?: string;
          purchase_round_id?: string;
          report_data?: Json;
          schema_version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "purchase_round_report_snapshots_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: true;
            referencedRelation: "purchase_rounds";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      purchase_rounds: {
        Row: {
          price_research_routine_id: string | null;
          price_research_date: string | null;
          budget_date: string | null;
          show_supplier_price_feedback: boolean;
          cancelled_at: string | null;
          company_id: string;
          completed_at: string | null;
          created_at: string;
          created_by: string | null;
          id: string;
          notes: string | null;
          started_at: string | null;
          status: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          price_research_routine_id?: string | null;
          price_research_date?: string | null;
          budget_date?: string | null;
          show_supplier_price_feedback?: boolean;
          cancelled_at?: string | null;
          company_id: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          notes?: string | null;
          started_at?: string | null;
          status?: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          price_research_routine_id?: string | null;
          price_research_date?: string | null;
          budget_date?: string | null;
          show_supplier_price_feedback?: boolean;
          cancelled_at?: string | null;
          company_id?: string;
          completed_at?: string | null;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          notes?: string | null;
          started_at?: string | null;
          status?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "purchase_rounds_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      purchase_suggestion_events: {
        Row: {
          action: string;
          chosen_quantity: number | null;
          company_id: string;
          created_at: string;
          created_by: string | null;
          id: string;
          product_id: string;
          suggested_quantity: number | null;
          valid_until: string;
        };
        Insert: {
          action: string;
          chosen_quantity?: number | null;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          product_id: string;
          suggested_quantity?: number | null;
          valid_until: string;
        };
        Update: {
          action?: string;
          chosen_quantity?: number | null;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          product_id?: string;
          suggested_quantity?: number | null;
          valid_until?: string;
        };
        Relationships: [
          {
            foreignKeyName: "purchase_suggestion_events_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      quotation_items: {
        Row: {
          commercial_status: string;
          company_id: string;
          comparison_unit_id: string | null;
          created_at: string;
          estimated_conversion_rate: number | null;
          estimated_pricing_quantity: number | null;
          form_base_quantity: number | null;
          form_unit_quantity: number | null;
          group_id: string;
          id: string;
          notes: string | null;
          pricing_unit_id: string;
          product_id: string;
          purchase_form_id: string | null;
          purchase_round_id: string;
          purchase_unit_id: string;
          requested_quantity: number;
          updated_at: string;
        };
        Insert: {
          commercial_status?: string;
          company_id: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          estimated_conversion_rate?: number | null;
          estimated_pricing_quantity?: number | null;
          form_base_quantity?: number | null;
          form_unit_quantity?: number | null;
          group_id: string;
          id?: string;
          notes?: string | null;
          pricing_unit_id: string;
          product_id: string;
          purchase_form_id?: string | null;
          purchase_round_id: string;
          purchase_unit_id: string;
          requested_quantity: number;
          updated_at?: string;
        };
        Update: {
          commercial_status?: string;
          company_id?: string;
          comparison_unit_id?: string | null;
          created_at?: string;
          estimated_conversion_rate?: number | null;
          estimated_pricing_quantity?: number | null;
          form_base_quantity?: number | null;
          form_unit_quantity?: number | null;
          group_id?: string;
          id?: string;
          notes?: string | null;
          pricing_unit_id?: string;
          product_id?: string;
          purchase_form_id?: string | null;
          purchase_round_id?: string;
          purchase_unit_id?: string;
          requested_quantity?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "quotation_items_company_id_comparison_unit_id_fkey";
            columns: ["company_id", "comparison_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_items_company_id_group_id_fkey";
            columns: ["company_id", "group_id"];
            isOneToOne: false;
            referencedRelation: "purchase_round_groups";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_items_company_id_pricing_unit_id_fkey";
            columns: ["company_id", "pricing_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_items_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_items_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "purchase_rounds";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_items_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "v_purchase_round_progress";
            referencedColumns: ["company_id", "purchase_round_id"];
          },
          {
            foreignKeyName: "quotation_items_company_id_purchase_unit_id_fkey";
            columns: ["company_id", "purchase_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      quotation_response_attribute_values: {
        Row: {
          attribute_definition_id: string;
          company_id: string;
          confirmed_at: string;
          created_at: string;
          id: string;
          quotation_response_item_id: string;
          source_attribute_value_id: string | null;
          value_boolean: boolean | null;
          value_numeric: number | null;
          value_text: string | null;
          value_origin: string;
        };
        Insert: {
          attribute_definition_id: string;
          company_id: string;
          confirmed_at?: string;
          created_at?: string;
          id?: string;
          quotation_response_item_id: string;
          source_attribute_value_id?: string | null;
          value_boolean?: boolean | null;
          value_numeric?: number | null;
          value_text?: string | null;
          value_origin?: string;
        };
        Update: {
          attribute_definition_id?: string;
          company_id?: string;
          confirmed_at?: string;
          created_at?: string;
          id?: string;
          quotation_response_item_id?: string;
          source_attribute_value_id?: string | null;
          value_boolean?: boolean | null;
          value_numeric?: number | null;
          value_text?: string | null;
          value_origin?: string;
        };
        Relationships: [
          {
            foreignKeyName: "quotation_response_attribute_values_source_fkey";
            columns: ["source_attribute_value_id"];
            isOneToOne: false;
            referencedRelation: "quotation_response_attribute_values";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "quotation_response_attribute__company_id_attribute_definit_fkey";
            columns: ["company_id", "attribute_definition_id"];
            isOneToOne: false;
            referencedRelation: "product_attribute_definitions";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_response_attribute__company_id_quotation_respons_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "quotation_response_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_response_attribute__company_id_quotation_respons_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "v_current_response_prices";
            referencedColumns: ["company_id", "quotation_response_item_id"];
          },
        ];
      };
      quotation_response_items: {
        Row: {
          company_id: string;
          created_at: string;
          does_not_supply: boolean;
          form_base_per_unit: number | null;
          id: string;
          is_available: boolean | null;
          notes: string | null;
          quotation_response_id: string;
          quoted_price: number | null;
          supplier_quotation_item_id: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          does_not_supply?: boolean;
          form_base_per_unit?: number | null;
          id?: string;
          is_available?: boolean | null;
          notes?: string | null;
          quotation_response_id: string;
          quoted_price?: number | null;
          supplier_quotation_item_id: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          does_not_supply?: boolean;
          form_base_per_unit?: number | null;
          id?: string;
          is_available?: boolean | null;
          notes?: string | null;
          quotation_response_id?: string;
          quoted_price?: number | null;
          supplier_quotation_item_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "quotation_response_items_company_id_quotation_response_id_fkey";
            columns: ["company_id", "quotation_response_id"];
            isOneToOne: false;
            referencedRelation: "quotation_responses";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_response_items_company_id_supplier_quotation_ite_fkey";
            columns: ["company_id", "supplier_quotation_item_id"];
            isOneToOne: false;
            referencedRelation: "supplier_quotation_items";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      quotation_responses: {
        Row: {
          company_id: string;
          created_at: string;
          entered_by: string | null;
          id: string;
          round_supplier_id: string;
          source: string;
          started_at: string | null;
          status: string;
          submitted_at: string | null;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          entered_by?: string | null;
          id?: string;
          round_supplier_id: string;
          source: string;
          started_at?: string | null;
          status?: string;
          submitted_at?: string | null;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          entered_by?: string | null;
          id?: string;
          round_supplier_id?: string;
          source?: string;
          started_at?: string | null;
          status?: string;
          submitted_at?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "quotation_responses_company_id_round_supplier_id_fkey";
            columns: ["company_id", "round_supplier_id"];
            isOneToOne: false;
            referencedRelation: "round_suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      historical_nfe_imports: {
        Row: {
          access_key: string;
          company_id: string;
          created_at: string;
          file_name: string;
          file_size: number;
          fiscal_totals: Json;
          id: string;
          invoice_number: string;
          invoice_series: string | null;
          invoice_total: number;
          issued_at: string;
          issuer_document: string | null;
          issuer_name: string | null;
          posted_at: string | null;
          posted_by: string | null;
          recipient_document: string | null;
          recipient_name: string | null;
          status: string;
          storage_path: string;
          supplier_id: string | null;
          supplier_legal_entity_id: string | null;
          transferred_at: string | null;
          transferred_by: string | null;
          transferred_from_status: string | null;
          transferred_receipt_id: string | null;
          updated_at: string;
          uploaded_by: string | null;
          void_reason: string | null;
          voided_at: string | null;
        };
        Insert: {
          access_key: string;
          company_id: string;
          created_at?: string;
          file_name: string;
          file_size: number;
          fiscal_totals: Json;
          id?: string;
          invoice_number: string;
          invoice_series?: string | null;
          invoice_total: number;
          issued_at: string;
          issuer_document?: string | null;
          issuer_name?: string | null;
          posted_at?: string | null;
          posted_by?: string | null;
          recipient_document?: string | null;
          recipient_name?: string | null;
          status?: string;
          storage_path: string;
          supplier_id?: string | null;
          supplier_legal_entity_id?: string | null;
          transferred_at?: string | null;
          transferred_by?: string | null;
          transferred_from_status?: string | null;
          transferred_receipt_id?: string | null;
          updated_at?: string;
          uploaded_by?: string | null;
          void_reason?: string | null;
          voided_at?: string | null;
        };
        Update: {
          access_key?: string;
          company_id?: string;
          created_at?: string;
          file_name?: string;
          file_size?: number;
          fiscal_totals?: Json;
          id?: string;
          invoice_number?: string;
          invoice_series?: string | null;
          invoice_total?: number;
          issued_at?: string;
          issuer_document?: string | null;
          issuer_name?: string | null;
          posted_at?: string | null;
          posted_by?: string | null;
          recipient_document?: string | null;
          recipient_name?: string | null;
          status?: string;
          storage_path?: string;
          supplier_id?: string | null;
          supplier_legal_entity_id?: string | null;
          transferred_at?: string | null;
          transferred_by?: string | null;
          transferred_from_status?: string | null;
          transferred_receipt_id?: string | null;
          updated_at?: string;
          uploaded_by?: string | null;
          void_reason?: string | null;
          voided_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "historical_nfe_imports_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "historical_nfe_imports_legal_entity_fk";
            columns: ["company_id", "supplier_legal_entity_id"];
            isOneToOne: false;
            referencedRelation: "supplier_legal_entities";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "historical_nfe_imports_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "historical_nfe_imports_transfer_fk";
            columns: ["company_id", "transferred_receipt_id"];
            isOneToOne: false;
            referencedRelation: "receipts";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      historical_nfe_items: {
        Row: {
          barcode: string | null;
          commercial_quantity: number;
          commercial_unit: string | null;
          commercial_unit_price: number;
          company_id: string;
          created_at: string;
          description: string;
          id: string;
          import_id: string;
          item_discount: number;
          item_freight: number;
          item_insurance: number;
          item_other: number;
          line_number: string;
          match_confidence: number | null;
          match_method: string | null;
          net_product_total: number;
          notes: string | null;
          practiced_price: number | null;
          pricing_quantity: number | null;
          product_id: string | null;
          product_total: number;
          reconciliation_status: string;
          supplier_code: string | null;
          tributary_barcode: string | null;
          tributary_quantity: number;
          tributary_unit: string | null;
          tributary_unit_price: number;
          updated_at: string;
        };
        Insert: {
          barcode?: string | null;
          commercial_quantity: number;
          commercial_unit?: string | null;
          commercial_unit_price: number;
          company_id: string;
          created_at?: string;
          description: string;
          id?: string;
          import_id: string;
          item_discount?: number;
          item_freight?: number;
          item_insurance?: number;
          item_other?: number;
          line_number: string;
          match_confidence?: number | null;
          match_method?: string | null;
          net_product_total: number;
          notes?: string | null;
          practiced_price?: number | null;
          pricing_quantity?: number | null;
          product_id?: string | null;
          product_total: number;
          reconciliation_status?: string;
          supplier_code?: string | null;
          tributary_barcode?: string | null;
          tributary_quantity: number;
          tributary_unit?: string | null;
          tributary_unit_price: number;
          updated_at?: string;
        };
        Update: {
          barcode?: string | null;
          commercial_quantity?: number;
          commercial_unit?: string | null;
          commercial_unit_price?: number;
          company_id?: string;
          created_at?: string;
          description?: string;
          id?: string;
          import_id?: string;
          item_discount?: number;
          item_freight?: number;
          item_insurance?: number;
          item_other?: number;
          line_number?: string;
          match_confidence?: number | null;
          match_method?: string | null;
          net_product_total?: number;
          notes?: string | null;
          practiced_price?: number | null;
          pricing_quantity?: number | null;
          product_id?: string | null;
          product_total?: number;
          reconciliation_status?: string;
          supplier_code?: string | null;
          tributary_barcode?: string | null;
          tributary_quantity?: number;
          tributary_unit?: string | null;
          tributary_unit_price?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "historical_nfe_items_company_id_import_id_fkey";
            columns: ["company_id", "import_id"];
            isOneToOne: false;
            referencedRelation: "historical_nfe_imports";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "historical_nfe_items_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      receipt_documents: {
        Row: {
          access_key: string;
          company_id: string;
          created_at: string;
          file_name: string;
          file_size: number;
          fiscal_totals: Json | null;
          historical_import_id: string | null;
          id: string;
          invoice_number: string | null;
          invoice_series: string | null;
          invoice_total: number | null;
          issued_at: string | null;
          issuer_document: string | null;
          issuer_name: string | null;
          kind: string;
          recipient_document: string | null;
          recipient_name: string | null;
          receipt_id: string;
          storage_bucket: string;
          storage_path: string;
          supplier_legal_entity_id: string | null;
          uploaded_by: string | null;
        };
        Insert: {
          access_key: string;
          company_id: string;
          created_at?: string;
          file_name: string;
          file_size: number;
          fiscal_totals?: Json | null;
          historical_import_id?: string | null;
          id?: string;
          invoice_number?: string | null;
          invoice_series?: string | null;
          invoice_total?: number | null;
          issued_at?: string | null;
          issuer_document?: string | null;
          issuer_name?: string | null;
          kind?: string;
          recipient_document?: string | null;
          recipient_name?: string | null;
          receipt_id: string;
          storage_bucket?: string;
          storage_path: string;
          supplier_legal_entity_id?: string | null;
          uploaded_by?: string | null;
        };
        Update: {
          access_key?: string;
          company_id?: string;
          created_at?: string;
          file_name?: string;
          file_size?: number;
          fiscal_totals?: Json | null;
          historical_import_id?: string | null;
          id?: string;
          invoice_number?: string | null;
          invoice_series?: string | null;
          invoice_total?: number | null;
          issued_at?: string | null;
          issuer_document?: string | null;
          issuer_name?: string | null;
          kind?: string;
          recipient_document?: string | null;
          recipient_name?: string | null;
          receipt_id?: string;
          storage_bucket?: string;
          storage_path?: string;
          supplier_legal_entity_id?: string | null;
          uploaded_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "receipt_documents_historical_import_fk";
            columns: ["company_id", "historical_import_id"];
            isOneToOne: false;
            referencedRelation: "historical_nfe_imports";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "receipt_documents_company_id_receipt_id_fkey";
            columns: ["company_id", "receipt_id"];
            isOneToOne: false;
            referencedRelation: "receipts";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "receipt_documents_legal_entity_fk";
            columns: ["company_id", "supplier_legal_entity_id"];
            isOneToOne: false;
            referencedRelation: "supplier_legal_entities";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      receipt_item_documents: {
        Row: {
          company_id: string;
          created_at: string;
          receipt_document_id: string;
          receipt_item_id: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          receipt_document_id: string;
          receipt_item_id: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          receipt_document_id?: string;
          receipt_item_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "receipt_item_documents_company_id_receipt_document_id_fkey";
            columns: ["company_id", "receipt_document_id"];
            isOneToOne: false;
            referencedRelation: "receipt_documents";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "receipt_item_documents_company_id_receipt_item_id_fkey";
            columns: ["company_id", "receipt_item_id"];
            isOneToOne: true;
            referencedRelation: "receipt_items";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      receipt_items: {
        Row: {
          company_id: string;
          created_at: string;
          id: string;
          logistic_quantity_received: number;
          notes: string | null;
          order_revision_item_id: string;
          practiced_price: number;
          price_unverified: boolean;
          pricing_quantity_received: number;
          receipt_id: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          id?: string;
          logistic_quantity_received: number;
          notes?: string | null;
          order_revision_item_id: string;
          practiced_price: number;
          price_unverified?: boolean;
          pricing_quantity_received: number;
          receipt_id: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          id?: string;
          logistic_quantity_received?: number;
          notes?: string | null;
          order_revision_item_id?: string;
          practiced_price?: number;
          price_unverified?: boolean;
          pricing_quantity_received?: number;
          receipt_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "receipt_items_company_id_order_revision_item_id_fkey";
            columns: ["company_id", "order_revision_item_id"];
            isOneToOne: false;
            referencedRelation: "order_revision_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "receipt_items_company_id_receipt_id_fkey";
            columns: ["company_id", "receipt_id"];
            isOneToOne: false;
            referencedRelation: "receipts";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      receipts: {
        Row: {
          checked_at: string | null;
          checked_by: string | null;
          company_id: string;
          created_at: string;
          id: string;
          invoice_number: string | null;
          invoice_series: string | null;
          invoice_total: number | null;
          nfe_totals: Json | null;
          notes: string | null;
          order_id: string;
          received_at: string | null;
          received_by: string | null;
          status: string;
          updated_at: string;
        };
        Insert: {
          checked_at?: string | null;
          checked_by?: string | null;
          company_id: string;
          created_at?: string;
          id?: string;
          invoice_number?: string | null;
          invoice_series?: string | null;
          invoice_total?: number | null;
          nfe_totals?: Json | null;
          notes?: string | null;
          order_id: string;
          received_at?: string | null;
          received_by?: string | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          checked_at?: string | null;
          checked_by?: string | null;
          company_id?: string;
          created_at?: string;
          id?: string;
          invoice_number?: string | null;
          invoice_series?: string | null;
          invoice_total?: number | null;
          nfe_totals?: Json | null;
          notes?: string | null;
          order_id?: string;
          received_at?: string | null;
          received_by?: string | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "receipts_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "receipts_company_id_order_id_fkey";
            columns: ["company_id", "order_id"];
            isOneToOne: false;
            referencedRelation: "v_order_delivery_status";
            referencedColumns: ["company_id", "order_id"];
          },
        ];
      };
      response_item_corrections: {
        Row: {
          company_id: string;
          corrected_by: string | null;
          created_at: string;
          field_name: string;
          id: string;
          new_value: Json | null;
          old_value: Json | null;
          quotation_response_item_id: string;
          reason: string;
        };
        Insert: {
          company_id: string;
          corrected_by?: string | null;
          created_at?: string;
          field_name: string;
          id?: string;
          new_value?: Json | null;
          old_value?: Json | null;
          quotation_response_item_id: string;
          reason: string;
        };
        Update: {
          company_id?: string;
          corrected_by?: string | null;
          created_at?: string;
          field_name?: string;
          id?: string;
          new_value?: Json | null;
          old_value?: Json | null;
          quotation_response_item_id?: string;
          reason?: string;
        };
        Relationships: [
          {
            foreignKeyName: "response_item_corrections_company_id_quotation_response_it_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "quotation_response_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "response_item_corrections_company_id_quotation_response_it_fkey";
            columns: ["company_id", "quotation_response_item_id"];
            isOneToOne: false;
            referencedRelation: "v_current_response_prices";
            referencedColumns: ["company_id", "quotation_response_item_id"];
          },
        ];
      };
      role_permissions: {
        Row: {
          created_at: string;
          permission_id: string;
          role_id: string;
        };
        Insert: {
          created_at?: string;
          permission_id: string;
          role_id: string;
        };
        Update: {
          created_at?: string;
          permission_id?: string;
          role_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "role_permissions_permission_id_fkey";
            columns: ["permission_id"];
            isOneToOne: false;
            referencedRelation: "permissions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "role_permissions_role_id_fkey";
            columns: ["role_id"];
            isOneToOne: false;
            referencedRelation: "roles";
            referencedColumns: ["id"];
          },
        ];
      };
      roles: {
        Row: {
          company_id: string;
          created_at: string;
          description: string | null;
          id: string;
          is_system: boolean;
          name: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_system?: boolean;
          name: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          description?: string | null;
          id?: string;
          is_system?: boolean;
          name?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "roles_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      round_supplier_groups: {
        Row: {
          added_after_initial_send: boolean;
          company_id: string;
          created_at: string;
          group_id: string;
          id: string;
          removed_at: string | null;
          round_supplier_id: string;
          updated_at: string;
        };
        Insert: {
          added_after_initial_send?: boolean;
          company_id: string;
          created_at?: string;
          group_id: string;
          id?: string;
          removed_at?: string | null;
          round_supplier_id: string;
          updated_at?: string;
        };
        Update: {
          added_after_initial_send?: boolean;
          company_id?: string;
          created_at?: string;
          group_id?: string;
          id?: string;
          removed_at?: string | null;
          round_supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "round_supplier_groups_company_id_group_id_fkey";
            columns: ["company_id", "group_id"];
            isOneToOne: false;
            referencedRelation: "purchase_round_groups";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "round_supplier_groups_company_id_round_supplier_id_fkey";
            columns: ["company_id", "round_supplier_id"];
            isOneToOne: false;
            referencedRelation: "round_suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      round_suppliers: {
        Row: {
          company_id: string;
          completed_at: string | null;
          created_at: string;
          first_accessed_at: string | null;
          first_sent_at: string | null;
          id: string;
          purchase_round_id: string;
          removal_reason: string | null;
          removed_at: string | null;
          removed_by: string | null;
          supplier_contact_id: string | null;
          supplier_id: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          completed_at?: string | null;
          created_at?: string;
          first_accessed_at?: string | null;
          first_sent_at?: string | null;
          id?: string;
          purchase_round_id: string;
          removal_reason?: string | null;
          removed_at?: string | null;
          removed_by?: string | null;
          supplier_contact_id?: string | null;
          supplier_id: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          completed_at?: string | null;
          created_at?: string;
          first_accessed_at?: string | null;
          first_sent_at?: string | null;
          id?: string;
          purchase_round_id?: string;
          removal_reason?: string | null;
          removed_at?: string | null;
          removed_by?: string | null;
          supplier_contact_id?: string | null;
          supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "round_suppliers_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "purchase_rounds";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "round_suppliers_company_id_purchase_round_id_fkey";
            columns: ["company_id", "purchase_round_id"];
            isOneToOne: false;
            referencedRelation: "v_purchase_round_progress";
            referencedColumns: ["company_id", "purchase_round_id"];
          },
          {
            foreignKeyName: "round_suppliers_company_id_supplier_contact_id_fkey";
            columns: ["company_id", "supplier_contact_id"];
            isOneToOne: false;
            referencedRelation: "supplier_contacts";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "round_suppliers_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      shopping_list_items: {
        Row: {
          added_by: string | null;
          company_id: string;
          created_at: string;
          id: string;
          imported_at: string | null;
          imported_to_id: string | null;
          imported_to_type: string | null;
          notes: string | null;
          origin: string;
          product_id: string;
          purchase_form_id: string | null;
          purchase_unit_id: string;
          requested_quantity: number;
          shopping_list_id: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          added_by?: string | null;
          company_id: string;
          created_at?: string;
          id?: string;
          imported_at?: string | null;
          imported_to_id?: string | null;
          imported_to_type?: string | null;
          notes?: string | null;
          origin?: string;
          product_id: string;
          purchase_form_id?: string | null;
          purchase_unit_id: string;
          requested_quantity: number;
          shopping_list_id: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          added_by?: string | null;
          company_id?: string;
          created_at?: string;
          id?: string;
          imported_at?: string | null;
          imported_to_id?: string | null;
          imported_to_type?: string | null;
          notes?: string | null;
          origin?: string;
          product_id?: string;
          purchase_form_id?: string | null;
          purchase_unit_id?: string;
          requested_quantity?: number;
          shopping_list_id?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "shopping_list_items_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "shopping_list_items_company_id_purchase_unit_id_fkey";
            columns: ["company_id", "purchase_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "shopping_list_items_company_id_shopping_list_id_fkey";
            columns: ["company_id", "shopping_list_id"];
            isOneToOne: false;
            referencedRelation: "shopping_lists";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      shopping_lists: {
        Row: {
          company_id: string;
          created_at: string;
          created_by: string | null;
          id: string;
          name: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          name?: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          name?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "shopping_lists_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      stock_count_entries: {
        Row: {
          company_id: string;
          counted_by: string | null;
          created_at: string;
          id: string;
          location: string | null;
          quantity: number;
          stock_count_id: string;
          stock_count_item_id: string;
        };
        Insert: {
          company_id: string;
          counted_by?: string | null;
          created_at?: string;
          id?: string;
          location?: string | null;
          quantity: number;
          stock_count_id: string;
          stock_count_item_id: string;
        };
        Update: {
          company_id?: string;
          counted_by?: string | null;
          created_at?: string;
          id?: string;
          location?: string | null;
          quantity?: number;
          stock_count_id?: string;
          stock_count_item_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "stock_count_entries_company_id_stock_count_id_fkey";
            columns: ["company_id", "stock_count_id"];
            isOneToOne: false;
            referencedRelation: "stock_counts";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "stock_count_entries_company_id_stock_count_item_id_fkey";
            columns: ["company_id", "stock_count_item_id"];
            isOneToOne: false;
            referencedRelation: "stock_count_items";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      stock_count_items: {
        Row: {
          company_id: string;
          created_at: string;
          id: string;
          needs_recount: boolean;
          product_id: string;
          stock_count_id: string;
          unit_id: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          id?: string;
          needs_recount?: boolean;
          product_id: string;
          stock_count_id: string;
          unit_id: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          id?: string;
          needs_recount?: boolean;
          product_id?: string;
          stock_count_id?: string;
          unit_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "stock_count_items_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "stock_count_items_company_id_stock_count_id_fkey";
            columns: ["company_id", "stock_count_id"];
            isOneToOne: false;
            referencedRelation: "stock_counts";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "stock_count_items_company_id_unit_id_fkey";
            columns: ["company_id", "unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      stock_counts: {
        Row: {
          closed_at: string | null;
          company_id: string;
          created_at: string;
          created_by: string | null;
          id: string;
          name: string | null;
          public_token: string;
          status: string;
          updated_at: string;
        };
        Insert: {
          closed_at?: string | null;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          name?: string | null;
          public_token?: string;
          status?: string;
          updated_at?: string;
        };
        Update: {
          closed_at?: string | null;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          name?: string | null;
          public_token?: string;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "stock_counts_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      supplier_categories: {
        Row: {
          category_id: string;
          company_id: string;
          created_at: string;
          supplier_id: string;
        };
        Insert: {
          category_id: string;
          company_id: string;
          created_at?: string;
          supplier_id: string;
        };
        Update: {
          category_id?: string;
          company_id?: string;
          created_at?: string;
          supplier_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_categories_company_id_category_id_fkey";
            columns: ["company_id", "category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_categories_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "supplier_categories_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_legal_entities: {
        Row: {
          company_id: string;
          created_at: string;
          created_by: string | null;
          document_number: string;
          id: string;
          is_active: boolean;
          is_primary: boolean;
          legal_name: string | null;
          source: string;
          supplier_id: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          document_number: string;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          legal_name?: string | null;
          source?: string;
          supplier_id: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          document_number?: string;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          legal_name?: string | null;
          source?: string;
          supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_legal_entities_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_contacts: {
        Row: {
          company_id: string;
          created_at: string;
          email: string | null;
          id: string;
          is_active: boolean;
          is_primary: boolean;
          name: string;
          notes: string | null;
          phone: string | null;
          role: string | null;
          supplier_id: string;
          updated_at: string;
          whatsapp: string | null;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          email?: string | null;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          name: string;
          notes?: string | null;
          phone?: string | null;
          role?: string | null;
          supplier_id: string;
          updated_at?: string;
          whatsapp?: string | null;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          email?: string | null;
          id?: string;
          is_active?: boolean;
          is_primary?: boolean;
          name?: string;
          notes?: string | null;
          phone?: string | null;
          role?: string | null;
          supplier_id?: string;
          updated_at?: string;
          whatsapp?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_contacts_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "supplier_contacts_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_product_aliases: {
        Row: {
          barcode: string | null;
          company_id: string;
          created_at: string;
          created_by: string | null;
          id: string;
          last_seen_at: string;
          normalized_name: string;
          product_id: string;
          source: string;
          supplier_code: string | null;
          supplier_id: string;
          supplier_name: string;
          updated_at: string;
        };
        Insert: {
          barcode?: string | null;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          last_seen_at?: string;
          normalized_name?: never;
          product_id: string;
          source?: string;
          supplier_code?: string | null;
          supplier_id: string;
          supplier_name: string;
          updated_at?: string;
        };
        Update: {
          barcode?: string | null;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          last_seen_at?: string;
          normalized_name?: never;
          product_id?: string;
          source?: string;
          supplier_code?: string | null;
          supplier_id?: string;
          supplier_name?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_product_aliases_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_product_aliases_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_product_nfe_unit_rules: {
        Row: {
          company_id: string;
          created_at: string;
          created_by: string | null;
          factor: number | null;
          id: string;
          last_used_at: string;
          mode: string;
          product_id: string;
          source: string;
          supplier_id: string;
          target_unit_id: string;
          updated_at: string;
          xml_unit: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          factor?: number | null;
          id?: string;
          last_used_at?: string;
          mode: string;
          product_id: string;
          source?: string;
          supplier_id: string;
          target_unit_id: string;
          updated_at?: string;
          xml_unit: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          factor?: number | null;
          id?: string;
          last_used_at?: string;
          mode?: string;
          product_id?: string;
          source?: string;
          supplier_id?: string;
          target_unit_id?: string;
          updated_at?: string;
          xml_unit?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_product_nfe_unit_rules_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_product_nfe_unit_rules_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_product_nfe_unit_rules_company_id_target_unit_id_fkey";
            columns: ["company_id", "target_unit_id"];
            isOneToOne: false;
            referencedRelation: "units";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_products: {
        Row: {
          company_id: string;
          created_at: string;
          id: string;
          manually_confirmed_at: string | null;
          product_id: string;
          source: string;
          status: string;
          supplier_id: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          id?: string;
          manually_confirmed_at?: string | null;
          product_id: string;
          source?: string;
          status?: string;
          supplier_id: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          id?: string;
          manually_confirmed_at?: string | null;
          product_id?: string;
          source?: string;
          status?: string;
          supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_products_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "supplier_products_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_products_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_purchase_pattern_decisions: {
        Row: {
          company_id: string;
          created_at: string;
          decided_by: string | null;
          detected_interval_weeks: number;
          detected_weekday: number;
          dismissed_until: string;
          id: string;
          order_count: number;
          supplier_id: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          decided_by?: string | null;
          detected_interval_weeks: number;
          detected_weekday: number;
          dismissed_until: string;
          id?: string;
          order_count: number;
          supplier_id: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          decided_by?: string | null;
          detected_interval_weeks?: number;
          detected_weekday?: number;
          dismissed_until?: string;
          id?: string;
          order_count?: number;
          supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_purchase_pattern_decisions_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: true;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_purchase_schedules: {
        Row: {
          anchor_date: string;
          category_id: string | null;
          company_id: string;
          created_at: string;
          expected_delivery_days: number | null;
          id: string;
          interval_weeks: number;
          is_active: boolean;
          label: string | null;
          last_dismissed_occurrence: string | null;
          notes: string | null;
          preferred_time: string | null;
          reminder_days_before: number;
          snoozed_until: string | null;
          supplier_id: string;
          updated_at: string;
          weekday: number;
          weekdays: number[];
        };
        Insert: {
          anchor_date?: string;
          category_id?: string | null;
          company_id: string;
          created_at?: string;
          expected_delivery_days?: number | null;
          id?: string;
          interval_weeks?: number;
          is_active?: boolean;
          label?: string | null;
          last_dismissed_occurrence?: string | null;
          notes?: string | null;
          preferred_time?: string | null;
          reminder_days_before?: number;
          snoozed_until?: string | null;
          supplier_id: string;
          updated_at?: string;
          weekday: number;
          weekdays?: number[];
        };
        Update: {
          anchor_date?: string;
          category_id?: string | null;
          company_id?: string;
          created_at?: string;
          expected_delivery_days?: number | null;
          id?: string;
          interval_weeks?: number;
          is_active?: boolean;
          label?: string | null;
          last_dismissed_occurrence?: string | null;
          notes?: string | null;
          preferred_time?: string | null;
          reminder_days_before?: number;
          snoozed_until?: string | null;
          supplier_id?: string;
          updated_at?: string;
          weekday?: number;
          weekdays?: number[];
        };
        Relationships: [
          {
            foreignKeyName: "supplier_purchase_schedules_company_id_category_id_fkey";
            columns: ["company_id", "category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_purchase_schedules_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "supplier_purchase_schedules_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_purchase_schedule_items: {
        Row: {
          company_id: string;
          created_at: string;
          default_quantity: number;
          id: string;
          notes: string | null;
          product_id: string;
          schedule_id: string;
          sort_order: number;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          default_quantity: number;
          id?: string;
          notes?: string | null;
          product_id: string;
          schedule_id: string;
          sort_order?: number;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          default_quantity?: number;
          id?: string;
          notes?: string | null;
          product_id?: string;
          schedule_id?: string;
          sort_order?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_purchase_schedule_items_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_purchase_schedule_items_company_id_schedule_id_fkey";
            columns: ["company_id", "schedule_id"];
            isOneToOne: false;
            referencedRelation: "supplier_purchase_schedules";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_notices: {
        Row: {
          amount: number | null;
          company_id: string;
          created_at: string;
          created_by: string | null;
          created_by_name: string;
          description: string | null;
          due_date: string | null;
          id: string;
          kind: string;
          priority: string;
          resolution_note: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          resolved_by_name: string | null;
          status: string;
          supplier_id: string;
          title: string;
          updated_at: string;
        };
        Insert: {
          amount?: number | null;
          company_id: string;
          created_at?: string;
          created_by?: string | null;
          created_by_name?: string;
          description?: string | null;
          due_date?: string | null;
          id?: string;
          kind: string;
          priority?: string;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          resolved_by_name?: string | null;
          status?: string;
          supplier_id: string;
          title: string;
          updated_at?: string;
        };
        Update: {
          amount?: number | null;
          company_id?: string;
          created_at?: string;
          created_by?: string | null;
          created_by_name?: string;
          description?: string | null;
          due_date?: string | null;
          id?: string;
          kind?: string;
          priority?: string;
          resolution_note?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          resolved_by_name?: string | null;
          status?: string;
          supplier_id?: string;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_notices_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "supplier_notices_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      supplier_quotation_items: {
        Row: {
          added_after_initial_send: boolean;
          company_id: string;
          created_at: string;
          id: string;
          quotation_item_id: string;
          removed_at: string | null;
          round_supplier_id: string;
          updated_at: string;
        };
        Insert: {
          added_after_initial_send?: boolean;
          company_id: string;
          created_at?: string;
          id?: string;
          quotation_item_id: string;
          removed_at?: string | null;
          round_supplier_id: string;
          updated_at?: string;
        };
        Update: {
          added_after_initial_send?: boolean;
          company_id?: string;
          created_at?: string;
          id?: string;
          quotation_item_id?: string;
          removed_at?: string | null;
          round_supplier_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_quotation_items_company_id_quotation_item_id_fkey";
            columns: ["company_id", "quotation_item_id"];
            isOneToOne: false;
            referencedRelation: "quotation_items";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_quotation_items_company_id_round_supplier_id_fkey";
            columns: ["company_id", "round_supplier_id"];
            isOneToOne: false;
            referencedRelation: "round_suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      suppliers: {
        Row: {
          company_id: string;
          created_at: string;
          document_number: string | null;
          id: string;
          legal_name: string | null;
          name: string;
          normalized_name: string;
          notes: string | null;
          purchase_limit: number | null;
          status: string;
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          document_number?: string | null;
          id?: string;
          legal_name?: string | null;
          name: string;
          normalized_name?: never;
          notes?: string | null;
          purchase_limit?: number | null;
          status?: string;
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          document_number?: string | null;
          id?: string;
          legal_name?: string | null;
          name?: string;
          normalized_name?: never;
          notes?: string | null;
          purchase_limit?: number | null;
          status?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "suppliers_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      units: {
        Row: {
          code: string;
          company_id: string;
          created_at: string;
          id: string;
          is_active: boolean;
          kind: string;
          name: string;
          symbol: string;
          updated_at: string;
        };
        Insert: {
          code: string;
          company_id: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          kind?: string;
          name: string;
          symbol: string;
          updated_at?: string;
        };
        Update: {
          code?: string;
          company_id?: string;
          created_at?: string;
          id?: string;
          is_active?: boolean;
          kind?: string;
          name?: string;
          symbol?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "units_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      v_purchase_demand_events: {
        Row: {
          company_id: string | null;
          occurred_at: string | null;
          product_id: string | null;
          purchase_quantity: number | null;
          quantity_reliable: boolean | null;
          source: string | null;
          source_document_id: string | null;
          supplier_id: string | null;
        };
        Relationships: [];
      };
      v_purchase_price_history: {
        Row: {
          access_key: string | null;
          company_id: string | null;
          event_id: string | null;
          historical_import_id: string | null;
          invoice_number: string | null;
          invoice_series: string | null;
          issuer_document: string | null;
          issuer_name: string | null;
          occurred_at: string | null;
          practiced_price: number | null;
          pricing_quantity: number | null;
          pricing_unit_symbol: string | null;
          product_id: string | null;
          product_name: string | null;
          receipt_id: string | null;
          source: string | null;
          supplier_id: string | null;
          supplier_name: string | null;
        };
        Relationships: [];
      };
      v_latest_supplier_product_price: {
        Row: {
          company_id: string | null;
          occurred_at: string | null;
          practiced_price: number | null;
          pricing_unit_symbol: string | null;
          product_id: string | null;
          source: string | null;
          supplier_id: string | null;
        };
        Relationships: [];
      };
      v_conversion_history: {
        Row: {
          company_id: string | null;
          conversion_rate: number | null;
          logistic_quantity_received: number | null;
          pricing_quantity_received: number | null;
          pricing_unit_id: string | null;
          product_id: string | null;
          purchase_unit_id: string | null;
          receipt_item_id: string | null;
          received_at: string | null;
          supplier_id: string | null;
        };
        Relationships: [];
      };
      v_current_response_prices: {
        Row: {
          company_id: string | null;
          current_price: number | null;
          last_negotiated_at: string | null;
          last_negotiation_id: string | null;
          quotation_response_id: string | null;
          quotation_response_item_id: string | null;
          quoted_price: number | null;
          supplier_quotation_item_id: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "quotation_response_items_company_id_quotation_response_id_fkey";
            columns: ["company_id", "quotation_response_id"];
            isOneToOne: false;
            referencedRelation: "quotation_responses";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "quotation_response_items_company_id_supplier_quotation_ite_fkey";
            columns: ["company_id", "supplier_quotation_item_id"];
            isOneToOne: false;
            referencedRelation: "supplier_quotation_items";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      v_order_delivery_status: {
        Row: {
          company_id: string | null;
          current_revision_id: string | null;
          delivery_due_date: string | null;
          is_due_today: boolean | null;
          is_overdue: boolean | null;
          order_id: string | null;
          order_number: number | null;
          overdue_days: number | null;
          status: string | null;
          supplier_id: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "orders_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
      v_purchase_round_progress: {
        Row: {
          budget_date: string | null;
          company_id: string | null;
          created_at: string | null;
          items_confirmed: number | null;
          notes: string | null;
          orders_created: number | null;
          purchase_round_id: string | null;
          status: string | null;
          suppliers_completed: number | null;
          suppliers_finalized: number | null;
          suppliers_pending: number | null;
          title: string | null;
          total_items: number | null;
          total_suppliers: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "purchase_rounds_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
        ];
      };
      v_quotation_history: {
        Row: {
          commercial_status: string | null;
          company_id: string | null;
          current_price: number | null;
          decided_at: string | null;
          does_not_supply: boolean | null;
          first_sent_at: string | null;
          is_available: boolean | null;
          last_negotiated_at: string | null;
          order_id: string | null;
          order_number: number | null;
          order_status: string | null;
          outcome: string | null;
          practiced_price: number | null;
          pricing_unit_symbol: string | null;
          product_id: string | null;
          product_name: string | null;
          purchase_round_id: string | null;
          purchase_unit_symbol: string | null;
          quotation_item_id: string | null;
          quotation_response_item_id: string | null;
          quoted_price: number | null;
          received_at: string | null;
          requested_quantity: number | null;
          response_notes: string | null;
          round_created_at: string | null;
          round_finished_at: string | null;
          round_status: string | null;
          round_supplier_id: string | null;
          round_title: string | null;
          selected_price: number | null;
          submitted_at: string | null;
          supplier_id: string | null;
          supplier_name: string | null;
          won_quantity: number | null;
        };
        Relationships: [];
      };
      v_realized_savings: {
        Row: {
          agreed_price: number | null;
          company_id: string | null;
          divergence_impact: number | null;
          negotiated_savings: number | null;
          order_id: string | null;
          order_revision_item_id: string | null;
          packaging_choice_result: number | null;
          practiced_price: number | null;
          pricing_quantity_received: number | null;
          product_id: string | null;
          quoted_price: number | null;
          realized_savings: number | null;
          receipt_id: string | null;
          received_at: string | null;
          supplier_id: string | null;
        };
        Relationships: [];
      };
      v_supplier_product_stats: {
        Row: {
          company_id: string | null;
          last_purchase_at: string | null;
          last_response_at: string | null;
          product_id: string | null;
          purchase_orders: number | null;
          quotation_opportunities: number | null;
          relationship_status: string | null;
          response_rate: number | null;
          responses: number | null;
          supplier_id: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "supplier_products_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "supplier_products_company_id_product_id_fkey";
            columns: ["company_id", "product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["company_id", "id"];
          },
          {
            foreignKeyName: "supplier_products_company_id_supplier_id_fkey";
            columns: ["company_id", "supplier_id"];
            isOneToOne: false;
            referencedRelation: "suppliers";
            referencedColumns: ["company_id", "id"];
          },
        ];
      };
    };
    Functions: {
      rpc_create_price_research_collection: { Args: { p_company_id: string; p_routine_id: string; p_date: string }; Returns: string };
      rpc_get_price_research_prices: { Args: { p_company_id: string; p_round_id: string }; Returns: Json };
      rpc_public_get_quotation_receipt: {
        Args: { p_token: string };
        Returns: Json;
      };
      rpc_service_claim_order_confirmation_reminders: {
        Args: { p_limit?: number };
        Returns: Database["public"]["Tables"]["order_confirmation_reminders"]["Row"][];
      };
      rpc_link_historical_nfe_issuer: {
        Args: {
          p_adopt_as_primary?: boolean;
          p_company_id: string;
          p_import_id: string;
          p_supplier_id: string;
        };
        Returns: string;
      };
      rpc_link_receipt_issuer: {
        Args: {
          p_access_key: string;
          p_adopt_as_primary?: boolean;
          p_company_id: string;
          p_receipt_id: string;
        };
        Returns: string;
      };
      rpc_refresh_receipt_nfe_totals: {
        Args: { p_company_id: string; p_receipt_id: string };
        Returns: Json;
      };
      rpc_restore_transferred_historical_nfe: {
        Args: {
          p_access_key: string;
          p_company_id: string;
          p_receipt_id: string;
        };
        Returns: boolean;
      };
      rpc_post_draft_receipt_with_documents: {
        Args: {
          p_company_id: string;
          p_invoice_number?: string;
          p_invoice_series?: string;
          p_invoice_total?: number;
          p_items: Json;
          p_notes?: string;
          p_receipt_id: string;
        };
        Returns: Json;
      };
      rpc_create_historical_nfe_import: {
        Args: {
          p_access_key: string;
          p_company_id: string;
          p_file_name: string;
          p_file_size: number;
          p_fiscal_totals: Json;
          p_invoice_number: string;
          p_invoice_series: string | null;
          p_invoice_total: number;
          p_import_id: string;
          p_issued_at: string;
          p_issuer_document: string | null;
          p_issuer_name: string | null;
          p_items: Json;
          p_recipient_document: string | null;
          p_recipient_name: string | null;
          p_storage_path: string;
          p_supplier_id: string | null;
        };
        Returns: string;
      };
      rpc_discard_historical_nfe_import: {
        Args: { p_company_id: string; p_import_id: string };
        Returns: boolean;
      };
      rpc_post_historical_nfe_import: {
        Args: {
          p_company_id: string;
          p_import_id: string;
          p_items: Json;
          p_supplier_id: string;
        };
        Returns: undefined;
      };
      rpc_post_historical_nfe_import_with_rules: {
        Args: {
          p_company_id: string;
          p_import_id: string;
          p_items: Json;
          p_supplier_id: string;
          p_unit_rules?: Json;
        };
        Returns: undefined;
      };
      rpc_receive_order_with_historical_nfe: {
        Args: {
          p_company_id: string;
          p_import_id: string;
          p_order_id: string;
        };
        Returns: Json;
      };
      rpc_transfer_historical_nfe_to_receipt: {
        Args: {
          p_company_id: string;
          p_import_id: string;
          p_receipt_id: string;
        };
        Returns: string;
      };
      rpc_analytics_supplier_delivery: {
        Args: {
          p_company_id: string;
          p_from?: string;
          p_product_ids?: string[];
          p_supplier_id?: string;
          p_to?: string;
        };
        Returns: {
          completed_orders: number;
          divergences: number;
          last_completed_at: string | null;
          received_total: number;
          supplier_id: string;
        }[];
      };
      rpc_analytics_supplier_performance: {
        Args: {
          p_company_id: string;
          p_from?: string;
          p_outcome?: string;
          p_product_ids?: string[];
          p_supplier_id?: string;
          p_to?: string;
        };
        Returns: {
          last_round_at: string;
          losses: number;
          no_responses: number;
          opportunities: number;
          purchase_orders: number;
          responses: number;
          supplier_id: string;
          supplier_name: string;
          unavailable: number;
          wins: number;
        }[];
      };
      rpc_quotation_history_summary: {
        Args: {
          p_company_id: string;
          p_from?: string;
          p_product_id?: string;
          p_supplier_id?: string;
          p_to?: string;
        };
        Returns: {
          average_price: number;
          last_price: number;
          losses: number;
          max_price: number;
          min_price: number;
          no_responses: number;
          opportunities: number;
          orders: number;
          responses: number;
          rounds: number;
          wins: number;
        }[];
      };
      rpc_create_direct_order_from_shopping_list: {
        Args: {
          p_company_id: string;
          p_delivery_due_date?: string;
          p_items: Json;
          p_shopping_item_ids: string[];
          p_supplier_id: string;
        };
        Returns: Json;
      };
      rpc_activate_round: {
        Args: { p_company_id: string; p_purchase_round_id: string };
        Returns: Json;
      };
      rpc_cancel_order: {
        Args: { p_company_id: string; p_order_id: string; p_reason: string };
        Returns: Json;
      };
      rpc_cancel_round: {
        Args: {
          p_company_id: string;
          p_purchase_round_id: string;
          p_reason: string;
        };
        Returns: Json;
      };
      rpc_cancel_round_group: {
        Args: { p_company_id: string; p_group_id: string };
        Returns: Json;
      };
      rpc_close_order_balance: {
        Args: { p_company_id: string; p_order_id: string; p_reason: string };
        Returns: Json;
      };
      rpc_close_round_group: {
        Args: { p_company_id: string; p_group_id: string };
        Returns: Json;
      };
      rpc_complete_round: {
        Args: { p_company_id: string; p_purchase_round_id: string; p_budget_date?: string | null };
        Returns: Json;
      };
      rpc_confirm_receipt_prices_from_nfe: {
        Args: {
          p_company_id: string;
          p_import_id: string;
          p_receipt_id: string;
        };
        Returns: Json;
      };
      rpc_confirm_receipt_prices: {
        Args: {
          p_company_id: string;
          p_invoice_number?: string;
          p_invoice_series?: string;
          p_invoice_total?: number;
          p_items: Json;
          p_receipt_id: string;
        };
        Returns: Json;
      };
      rpc_confirm_allocations_generate_orders: {
        Args: {
          p_allocation_ids: string[];
          p_company_id: string;
          p_delivery_due_date?: string;
          p_purchase_round_id: string;
        };
        Returns: Json;
      };
      rpc_correct_quotation_response_item: {
        Args: {
          p_company_id: string;
          p_does_not_supply?: boolean;
          p_is_available?: boolean;
          p_notes?: string;
          p_quotation_response_item_id: string;
          p_quoted_price?: number;
          p_reason?: string;
        };
        Returns: Json;
      };
      rpc_create_negotiation_reference_request: {
        Args: {
          p_company_id: string;
          p_expires_at: string;
          p_items: Json;
          p_round_supplier_id: string;
          p_token_hash: string;
        };
        Returns: string;
      };
      rpc_correct_quotation_item_with_conversion: {
        Args: {
          p_company_id: string;
          p_conversion_attribute_definition_id?: string;
          p_conversion_factor?: number;
          p_does_not_supply?: boolean;
          p_is_available?: boolean;
          p_notes?: string;
          p_quotation_response_item_id: string;
          p_quoted_price?: number;
          p_reason?: string;
        };
        Returns: Json;
      };
      rpc_create_direct_order: {
        Args: {
          p_company_id: string;
          p_delivery_due_date?: string;
          p_items: Json;
          p_supplier_id: string;
        };
        Returns: Json;
      };
      rpc_import_shopping_items_to_round: {
        Args: {
          p_company_id: string;
          p_group_id: string | null;
          p_round_id: string;
          p_shopping_item_ids: string[];
        };
        Returns: number;
      };
      rpc_create_supplier_with_contact: {
        Args: {
          p_company_id: string;
          p_contact_email?: string;
          p_contact_name?: string;
          p_contact_phone?: string;
          p_contact_role?: string;
          p_contact_whatsapp?: string;
          p_document_number?: string;
          p_legal_name?: string;
          p_name: string;
          p_notes?: string;
          p_purchase_limit?: number;
        };
        Returns: string;
      };
      rpc_add_invoice_item_to_order: {
        Args: {
          p_company_id: string;
          p_notes?: string;
          p_order_id: string;
          p_price: number;
          p_product_id: string;
          p_quantity: number;
        };
        Returns: Json;
      };
      rpc_create_order_revision: {
        Args: {
          p_company_id: string;
          p_delivery_due_date?: string;
          p_items: Json;
          p_order_id: string;
        };
        Returns: Json;
      };
      rpc_dashboard_snapshot: {
        Args: {
          p_company_id: string;
          p_dias_falha?: number;
          p_status_em_andamento?: string[];
        };
        Returns: {
          atraso_order_id: string;
          atraso_pior_dias: number;
          divergencia_comercial_order_id: string;
          divergencia_fornecedor_order_id: string;
          divergencias_comerciais: number;
          divergencias_fornecedor: number;
          entrega_hoje_order_id: string;
          entregas_hoje: number;
          falhas_envio: number;
          fornecedores_ativos: number;
          itens_sem_alocacao: number;
          pedidos_atrasados: number;
          pedidos_em_aberto: number;
          pedidos_rascunho: number;
          produtos_ativos: number;
          rascunho_order_id: string;
          revisao_order_id: string;
          revisoes_pendentes: number;
          rodadas: Json;
          rodadas_total: number;
        }[];
      };
      rpc_mark_order_revision_sent: {
        Args: { p_company_id: string; p_order_revision_id: string };
        Returns: Json;
      };
      rpc_confirm_order_manually: {
        Args: {
          p_channel: string;
          p_company_id: string;
          p_notes?: string;
          p_order_id: string;
          p_order_revision_id: string;
        };
        Returns: Json;
      };
      rpc_finalize_round_if_resolved: {
        Args: { p_company_id: string; p_purchase_round_id: string };
        Returns: Json;
      };
      rpc_get_purchase_round_report: {
        Args: { p_company_id: string; p_purchase_round_id: string };
        Returns: Json;
      };
      rpc_get_purchase_demand_baselines: {
        Args: {
          p_company_id: string;
          p_history_weeks?: number;
          p_limit?: number;
        };
        Returns: {
          active_weeks: number;
          cadence_confidence_percent: number;
          cadence_weeks: number;
          category_id: string;
          confidence: string;
          current_cycle_has_purchase: boolean;
          current_week_received_quantity: number;
          historical_nfe_count: number;
          historical_weekly_quantity: number | null;
          history_event_count: number;
          last_received_at: string | null;
          next_expected_date: string;
          observed_weeks: number;
          open_order_quantity: number;
          open_quotation_quantity: number;
          preferred_supplier_id: string | null;
          preferred_supplier_name: string | null;
          product_id: string;
          product_name: string;
          purchase_unit: string;
          quantity_event_count: number;
          quantity_reliable: boolean;
          receipt_count: number;
          shopping_list_quantity: number;
          variation_percent: number;
        }[];
      };
      rpc_get_purchase_suggestions: {
        Args: {
          p_company_id: string;
          p_history_weeks?: number;
          p_limit?: number;
        };
        Returns: {
          active_weeks: number;
          confidence: string;
          current_week_received_quantity: number;
          expected_weekly_quantity: number;
          last_received_at: string | null;
          observed_weeks: number;
          open_order_quantity: number;
          open_quotation_quantity: number;
          product_id: string;
          product_name: string;
          purchase_unit: string;
          shopping_list_quantity: number;
          suggested_quantity: number;
          variation_percent: number;
        }[];
      };
      rpc_accept_purchase_suggestion: {
        Args: {
          p_company_id: string;
          p_product_id: string;
          p_quantity: number;
          p_suggested_quantity?: number | null;
        };
        Returns: string;
      };
      rpc_dismiss_purchase_suggestion: {
        Args: {
          p_company_id: string;
          p_product_id: string;
          p_suggested_quantity?: number | null;
        };
        Returns: string;
      };
      rpc_whatsapp_metrics: {
        Args: { p_company_id: string; p_days: number };
        Returns: Json;
      };
      rpc_forget_supplier_product_alias: {
        Args: {
          p_company_id: string;
          p_receipt_id: string;
          p_supplier_code?: string;
          p_supplier_name: string;
        };
        Returns: boolean;
      };
      rpc_learn_supplier_product_alias: {
        Args: {
          p_barcode?: string;
          p_company_id: string;
          p_order_revision_item_id: string;
          p_receipt_id: string;
          p_supplier_code?: string;
          p_supplier_name: string;
        };
        Returns: string;
      };
      rpc_list_orders_page: {
        Args: {
          p_company_id: string;
          p_from?: string;
          p_order_number?: number;
          p_page?: number;
          p_page_size?: number;
          p_situation?: string;
          p_supplier_id?: string;
          p_to?: string;
        };
        Returns: Json;
      };
      rpc_list_editable_product_units: {
        Args: { p_company_id: string };
        Returns: Json;
      };
      rpc_get_purchase_round_realization: {
        Args: {
          p_company_id: string;
          p_purchase_round_id: string;
        };
        Returns: Json;
      };
      rpc_list_products_page: {
        Args: {
          p_category_id?: string;
          p_company_id: string;
          p_page?: number;
          p_page_size?: number;
          p_search?: string;
          p_status?: string;
        };
        Returns: Json;
      };
      rpc_product_units_lock_reason: {
        Args: {
          p_company_id: string;
          p_product_id: string;
        };
        Returns: string | null;
      };
      rpc_product_name_exposure: {
        Args: {
          p_company_id: string;
          p_product_id: string;
        };
        Returns: Json;
      };
      rpc_product_delete_preview: {
        Args: {
          p_company_id: string;
          p_product_id: string;
        };
        Returns: Json;
      };
      rpc_delete_product: {
        Args: {
          p_company_id: string;
          p_product_id: string;
        };
        Returns: Json;
      };
      rpc_save_supplier_product_nfe_unit_rule: {
        Args: {
          p_company_id: string;
          p_factor?: number;
          p_mode: string;
          p_order_revision_item_id: string;
          p_receipt_id: string;
          p_target_kind: string;
          p_xml_unit: string;
        };
        Returns: string;
      };
      rpc_save_receipt_nfe_totals: {
        Args: {
          p_company_id: string;
          p_receipt_id: string;
          p_totals: Json | null;
        };
        Returns: undefined;
      };
      rpc_set_response_item_form_quantity: {
        Args: {
          p_base_per_unit: number;
          p_company_id: string;
          p_quotation_response_item_id: string;
        };
        Returns: undefined;
      };
      rpc_sync_product_purchase_forms: {
        Args: {
          p_company_id: string;
          p_forms: Json;
          p_product_id: string;
        };
        Returns: Json;
      };
      rpc_update_unused_product_units: {
        Args: {
          p_company_id: string;
          p_comparison_unit_id?: string | null;
          p_pricing_unit_id: string;
          p_product_id: string;
          p_purchase_unit_id: string;
        };
        Returns: Json;
      };
      rpc_bulk_update_unused_product_units: {
        Args: {
          p_changes: Json;
          p_company_id: string;
        };
        Returns: Json;
      };
      rpc_mark_round_supplier_sent: {
        Args: { p_company_id: string; p_round_supplier_id: string };
        Returns: Json;
      };
      rpc_remove_round_supplier: {
        Args: {
          p_company_id: string;
          p_reason: string;
          p_round_supplier_id: string;
        };
        Returns: Json;
      };
      rpc_post_receipt: {
        Args: {
          p_company_id: string;
          p_items: Json;
          p_notes?: string;
          p_order_id: string;
          p_received_at: string;
        };
        Returns: Json;
      };
      rpc_post_draft_receipt: {
        Args: {
          p_company_id: string;
          p_invoice_number?: string;
          p_invoice_series?: string;
          p_invoice_total?: number;
          p_items: Json;
          p_notes?: string;
          p_receipt_id: string;
        };
        Returns: Json;
      };
      rpc_publish_product_import_items: {
        Args: {
          p_batch_id: string;
          p_company_id: string;
          p_item_ids: string[];
        };
        Returns: number;
      };
      rpc_register_order_arrival: {
        Args: {
          p_company_id: string;
          p_invoice_number?: string;
          p_invoice_series?: string;
          p_invoice_total?: number;
          p_notes?: string;
          p_order_id: string;
          p_received_at?: string;
        };
        Returns: Json;
      };
      rpc_public_confirm_order: { Args: { p_token: string }; Returns: Json };
      rpc_public_confirm_order_validated: {
        Args: {
          p_packaging_presentations_confirmed?: boolean;
          p_token: string;
        };
        Returns: Json;
      };
      rpc_public_get_order: { Args: { p_token: string }; Returns: Json };
      rpc_public_get_negotiation_reference: {
        Args: { p_token: string };
        Returns: Json;
      };
      rpc_public_get_order_packaging_context: {
        Args: { p_token: string };
        Returns: Json;
      };
      rpc_public_get_receiving_display: {
        Args: { p_token: string };
        Returns: Json;
      };
      rpc_public_get_stock_count: { Args: { p_token: string }; Returns: Json };
      rpc_public_get_quotation: { Args: { p_token: string }; Returns: Json };
      rpc_public_get_quotation_conversion_context: {
        Args: { p_token: string };
        Returns: Json;
      };
      rpc_public_get_quotation_price_context: {
        Args: { p_token: string };
        Returns: {
          last_supplier_price: number | null;
          last_supplier_price_at: string | null;
          supplier_quotation_item_id: string;
        }[];
      };
      rpc_public_report_order_divergence: {
        Args: { p_divergences: Json; p_token: string };
        Returns: Json;
      };
      rpc_public_submit_quotation: {
        Args: { p_items: Json; p_token: string };
        Returns: Json;
      };
      rpc_public_submit_quotation_validated: {
        Args: { p_items: Json; p_token: string };
        Returns: Json;
      };
      rpc_public_submit_negotiation_reference: {
        Args: { p_items: Json; p_token: string };
        Returns: Json;
      };
      rpc_revoke_receiving_display_link: {
        Args: { p_company_id: string };
        Returns: boolean;
      };
      rpc_record_manual_quotation_item: {
        Args: {
          p_company_id: string;
          p_does_not_supply?: boolean;
          p_notes?: string;
          p_quoted_price?: number;
          p_supplier_quotation_item_id: string;
        };
        Returns: string;
      };
      rpc_record_manual_quotation_item_with_conversion: {
        Args: {
          p_company_id: string;
          p_conversion_attribute_definition_id?: string;
          p_conversion_factor?: number;
          p_does_not_supply?: boolean;
          p_notes?: string;
          p_quoted_price?: number;
          p_supplier_quotation_item_id: string;
        };
        Returns: string;
      };
      rpc_record_negotiation: {
        Args: {
          p_channel: string;
          p_company_id: string;
          p_new_price: number;
          p_notes?: string;
          p_quotation_response_item_id: string;
        };
        Returns: Json;
      };
      rpc_revoke_negotiation_reference_request: {
        Args: { p_company_id: string; p_request_id: string };
        Returns: boolean;
      };
      rpc_resolve_commercial_divergence: {
        Args: {
          p_company_id: string;
          p_divergence_id: string;
          p_resolution_notes?: string;
          p_status: string;
        };
        Returns: Json;
      };
      rpc_resolve_order_divergence: {
        Args: {
          p_company_id: string;
          p_notes?: string;
          p_order_divergence_id: string;
          p_status: string;
        };
        Returns: Json;
      };
      rpc_service_create_purchase_assistant_digest: {
        Args: {
          p_company_id: string;
          p_overdue_schedule_count: number;
          p_schedule_count: number;
          p_suggestion_count: number;
        };
        Returns: number;
      };
      rpc_round_snapshot: {
        Args: { p_company_id: string; p_purchase_round_id: string };
        Returns: {
          alocacoes_rascunho: number;
          fornecedores: number;
          fornecedores_enviados: number;
          fornecedores_responderam: number;
          grupos_abertos: number;
          itens_alocados: number;
          itens_ativos: number;
          itens_com_resposta: number;
          itens_negociados: number;
          itens_prontos: number;
          pedidos_gerados: number;
        }[];
      };
      rpc_upsert_round_supplier_groups: {
        Args: {
          p_company_id: string;
          p_group_ids: string[];
          p_purchase_round_id: string;
          p_supplier_contact_id: string;
          p_supplier_id: string;
        };
        Returns: Json;
      };
      rpc_search_company: {
        Args: {
          p_company_id: string;
          p_limit?: number;
          p_orders?: boolean;
          p_products?: boolean;
          p_rounds?: boolean;
          p_suppliers?: boolean;
          p_term: string;
        };
        Returns: {
          id: string;
          kind: string;
          rank: number;
          subtitle: string;
          title: string;
        }[];
      };
      rpc_service_log_communication: {
        Args: {
          p_channel: string;
          p_company_id: string;
          p_error_message?: string;
          p_external_message_id?: string;
          p_order_revision_id?: string;
          p_provider: string;
          p_round_supplier_id?: string;
          p_status: string;
          p_supplier_contact_id?: string;
          p_supplier_id: string;
        };
        Returns: string;
      };
      rpc_service_provision_company: {
        Args: {
          p_currency_code?: string;
          p_document_number?: string;
          p_legal_name?: string;
          p_name: string;
          p_owner_user_id: string;
          p_timezone?: string;
        };
        Returns: string;
      };
      rpc_service_store_public_token: {
        Args: {
          p_company_id: string;
          p_expires_at?: string;
          p_order_revision_id?: string;
          p_purpose: string;
          p_round_supplier_id?: string;
          p_supplier_id: string;
          p_token_hash?: string;
        };
        Returns: string;
      };
      rpc_service_rotate_receiving_display_link: {
        Args: {
          p_company_id: string;
          p_created_by: string;
          p_token_hash: string;
        };
        Returns: string;
      };
      rpc_service_update_communication_log: {
        Args: {
          p_communication_log_id: string;
          p_company_id: string;
          p_error_message?: string;
          p_external_message_id?: string;
          p_status: string;
        };
        Returns: string;
      };
      rpc_session_context: {
        Args: never;
        Returns: {
          company_id: string;
          company_document_number: string | null;
          company_legal_name: string | null;
          company_logo_path: string | null;
          company_name: string;
          company_status: string;
          company_timezone: string;
          member_id: string;
          permissions: string[];
          role_id: string;
          role_name: string;
        }[];
      };
      rpc_update_company_profile: {
        Args: {
          p_company_id: string;
          p_document_number?: string | null;
          p_legal_name?: string | null;
          p_logo_path?: string | null;
          p_name: string;
          p_timezone?: string;
        };
        Returns: Json;
      };
      rpc_update_draft_order_revision: {
        Args: {
          p_company_id: string;
          p_delivery_due_date?: string;
          p_items: Json;
          p_order_revision_id: string;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
