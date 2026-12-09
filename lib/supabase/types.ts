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
    PostgrestVersion: "13.0.4";
  };
  public: {
    Tables: {
      addon: {
        Row: {
          active: boolean;
          capacity: number | null;
          category: Database["public"]["Enums"]["addon_category"];
          created_at: string;
          description: string;
          eligible_tier_ids: string[] | null;
          id: string;
          max_per_person: number;
          name: string;
          org_id: string;
          requires_registration: boolean;
          sort: number;
          stripe_product_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          active?: boolean;
          capacity?: number | null;
          category?: Database["public"]["Enums"]["addon_category"];
          created_at?: string;
          description?: string;
          eligible_tier_ids?: string[] | null;
          id?: string;
          max_per_person?: number;
          name: string;
          org_id: string;
          requires_registration?: boolean;
          sort?: number;
          stripe_product_id?: string | null;
          updated_at?: string;
        };
        Update: {
          active?: boolean;
          capacity?: number | null;
          category?: Database["public"]["Enums"]["addon_category"];
          created_at?: string;
          description?: string;
          eligible_tier_ids?: string[] | null;
          id?: string;
          max_per_person?: number;
          name?: string;
          org_id?: string;
          requires_registration?: boolean;
          sort?: number;
          stripe_product_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "addon_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      billing_email_log: {
        Row: {
          created_at: string;
          id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
        };
        Relationships: [];
      };
      checkout_hold: {
        Row: {
          addons: NonNullable<Json>;
          created_at: string;
          email: string | null;
          expires_at: string;
          id: string;
          org_id: string;
          session_id: string | null;
          tier_offer_id: string | null;
          user_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          addons?: NonNullable<Json>;
          created_at?: string;
          email?: string | null;
          expires_at: string;
          id?: string;
          org_id: string;
          session_id?: string | null;
          tier_offer_id?: string | null;
          user_id?: string | null;
        };
        Update: {
          addons?: NonNullable<Json>;
          created_at?: string;
          email?: string | null;
          expires_at?: string;
          id?: string;
          org_id?: string;
          session_id?: string | null;
          tier_offer_id?: string | null;
          user_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "checkout_hold_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "checkout_hold_tier_offer_id_fkey";
            columns: ["tier_offer_id"];
            isOneToOne: false;
            referencedRelation: "offer";
            referencedColumns: ["id"];
          },
        ];
      };
      connect_account: {
        Row: {
          access_until: string | null;
          account_link: string | null;
          catalog_synced_at: string | null;
          country_code: string;
          created_at: string;
          id: string;
          is_founder: boolean;
          livemode: boolean;
          org_id: string | null;
          registrations_since: string | null;
          subscription_id: string | null;
          subscription_status: string | null;
          subscription_type:
            | Database["public"]["Enums"]["subscription_type"]
            | null;
          updated_at: string;
          usage: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          access_until?: string | null;
          account_link?: string | null;
          catalog_synced_at?: string | null;
          country_code: string;
          created_at?: string;
          id: string;
          is_founder?: boolean;
          livemode?: boolean;
          org_id?: string | null;
          registrations_since?: string | null;
          subscription_id?: string | null;
          subscription_status?: string | null;
          subscription_type?:
            | Database["public"]["Enums"]["subscription_type"]
            | null;
          updated_at?: string;
          usage?: NonNullable<Json>;
        };
        Update: {
          access_until?: string | null;
          account_link?: string | null;
          catalog_synced_at?: string | null;
          country_code?: string;
          created_at?: string;
          id?: string;
          is_founder?: boolean;
          livemode?: boolean;
          org_id?: string | null;
          registrations_since?: string | null;
          subscription_id?: string | null;
          subscription_status?: string | null;
          subscription_type?:
            | Database["public"]["Enums"]["subscription_type"]
            | null;
          updated_at?: string;
          usage?: NonNullable<Json>;
        };
        Relationships: [
          {
            foreignKeyName: "connect_account_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: true;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      connect_price: {
        Row: {
          account_id: string;
          active: boolean;
          currency: string;
          price_id: string;
          product_id: string;
          unit_amount: number | null;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          active: boolean;
          currency: string;
          price_id: string;
          product_id: string;
          unit_amount?: number | null;
        };
        Update: {
          account_id?: string;
          active?: boolean;
          currency?: string;
          price_id?: string;
          product_id?: string;
          unit_amount?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "connect_price_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "connect_account";
            referencedColumns: ["id"];
          },
        ];
      };
      connect_product: {
        Row: {
          account_id: string;
          active: boolean;
          created: number | null;
          default_price_id: string | null;
          metadata: NonNullable<Json>;
          name: string;
          product_id: string;
        };
        ComputedFields: never;
        Insert: {
          account_id: string;
          active: boolean;
          created?: number | null;
          default_price_id?: string | null;
          metadata?: NonNullable<Json>;
          name?: string;
          product_id: string;
        };
        Update: {
          account_id?: string;
          active?: boolean;
          created?: number | null;
          default_price_id?: string | null;
          metadata?: NonNullable<Json>;
          name?: string;
          product_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "connect_product_account_id_fkey";
            columns: ["account_id"];
            isOneToOne: false;
            referencedRelation: "connect_account";
            referencedColumns: ["id"];
          },
        ];
      };
      currency: {
        Row: {
          code: string;
          exponent: number;
          min_amount: number | null;
          step: number;
        };
        ComputedFields: never;
        Insert: {
          code: string;
          exponent?: number;
          min_amount?: number | null;
          step?: number;
        };
        Update: {
          code?: string;
          exponent?: number;
          min_amount?: number | null;
          step?: number;
        };
        Relationships: [];
      };
      demo_org: {
        Row: {
          created_at: string;
          keep_members: string[];
          label: string;
          last_reset_at: string | null;
          org_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          keep_members?: string[];
          label?: string;
          last_reset_at?: string | null;
          org_id: string;
        };
        Update: {
          created_at?: string;
          keep_members?: string[];
          label?: string;
          last_reset_at?: string | null;
          org_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "demo_org_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: true;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      form: {
        Row: {
          allow_multiple: boolean;
          banner_alt: string | null;
          banner_mode: string;
          banner_path: string | null;
          created_at: string;
          id: string;
          meta: Json | null;
          org_id: string;
          schema: string | null;
          short_name: string;
          type: Database["public"]["Enums"]["form_type"];
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          allow_multiple?: boolean;
          banner_alt?: string | null;
          banner_mode?: string;
          banner_path?: string | null;
          created_at?: string;
          id?: string;
          meta?: Json | null;
          org_id: string;
          schema?: string | null;
          short_name: string;
          type: Database["public"]["Enums"]["form_type"];
          updated_at?: string;
        };
        Update: {
          allow_multiple?: boolean;
          banner_alt?: string | null;
          banner_mode?: string;
          banner_path?: string | null;
          created_at?: string;
          id?: string;
          meta?: Json | null;
          org_id?: string;
          schema?: string | null;
          short_name?: string;
          type?: Database["public"]["Enums"]["form_type"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "form_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      form_alias: {
        Row: {
          created_at: string;
          form_id: string;
          org_id: string;
          short_name: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          form_id: string;
          org_id: string;
          short_name: string;
        };
        Update: {
          created_at?: string;
          form_id?: string;
          org_id?: string;
          short_name?: string;
        };
        Relationships: [
          {
            foreignKeyName: "form_alias_form_id_fkey";
            columns: ["form_id"];
            isOneToOne: false;
            referencedRelation: "form";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "form_alias_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      invite_resend_log: {
        Row: {
          id: number;
          org_id: string;
          sent_at: string;
          sent_by: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id?: number;
          org_id: string;
          sent_at?: string;
          sent_by?: string | null;
          user_id: string;
        };
        Update: {
          id?: number;
          org_id?: string;
          sent_at?: string;
          sent_by?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "invite_resend_log_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      mail_queue: {
        Row: {
          created_at: string | null;
          job_data: NonNullable<Json>;
          job_id: string;
          max_retries: number | null;
          priority: number | null;
          retry_count: number | null;
          scheduled_at: string | null;
          status: Database["public"]["Enums"]["email_status"];
        };
        ComputedFields: never;
        Insert: {
          created_at?: string | null;
          job_data: NonNullable<Json>;
          job_id?: string;
          max_retries?: number | null;
          priority?: number | null;
          retry_count?: number | null;
          scheduled_at?: string | null;
          status?: Database["public"]["Enums"]["email_status"];
        };
        Update: {
          created_at?: string | null;
          job_data?: NonNullable<Json>;
          job_id?: string;
          max_retries?: number | null;
          priority?: number | null;
          retry_count?: number | null;
          scheduled_at?: string | null;
          status?: Database["public"]["Enums"]["email_status"];
        };
        Relationships: [];
      };
      mail_queue_logs: {
        Row: {
          created_at: string;
          job_id: string | null;
          level: string;
          log_id: number;
          message: string;
          meta: Json | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          job_id?: string | null;
          level: string;
          log_id?: number;
          message: string;
          meta?: Json | null;
        };
        Update: {
          created_at?: string;
          job_id?: string | null;
          level?: string;
          log_id?: number;
          message?: string;
          meta?: Json | null;
        };
        Relationships: [];
      };
      member: {
        Row: {
          access: Database["public"]["Enums"]["member_access"];
          attended: number[];
          created_at: string | null;
          email: string | null;
          fname: string;
          institution: string;
          lname: string;
          org_id: string;
          updated_at: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          access?: Database["public"]["Enums"]["member_access"];
          attended?: number[];
          created_at?: string | null;
          email?: string | null;
          fname: string;
          institution?: string;
          lname: string;
          org_id: string;
          updated_at?: string | null;
          user_id: string;
        };
        Update: {
          access?: Database["public"]["Enums"]["member_access"];
          attended?: number[];
          created_at?: string | null;
          email?: string | null;
          fname?: string;
          institution?: string;
          lname?: string;
          org_id?: string;
          updated_at?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "member_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      member_schedule: {
        Row: {
          created_at: string;
          org_id: string;
          session_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          org_id: string;
          session_id: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          org_id?: string;
          session_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "member_schedule_member_fk";
            columns: ["user_id", "org_id"];
            isOneToOne: false;
            referencedRelation: "member";
            referencedColumns: ["user_id", "org_id"];
          },
          {
            foreignKeyName: "member_schedule_session_fk";
            columns: ["session_id", "org_id"];
            isOneToOne: false;
            referencedRelation: "schedule_session";
            referencedColumns: ["id", "org_id"];
          },
        ];
      };
      member_schedule_feed: {
        Row: {
          created_at: string;
          org_id: string;
          token: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          org_id: string;
          token?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          org_id?: string;
          token?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "member_schedule_feed_member_fk";
            columns: ["user_id", "org_id"];
            isOneToOne: true;
            referencedRelation: "member";
            referencedColumns: ["user_id", "org_id"];
          },
        ];
      };
      offer: {
        Row: {
          active: boolean;
          addon_id: string | null;
          amount: number;
          capacity: number | null;
          created_at: string;
          currency: string;
          ends_at: string | null;
          id: string;
          label: string;
          org_id: string;
          sort: number;
          starts_at: string | null;
          stripe_price_id: string | null;
          tier_id: string | null;
          offer_on_sale: boolean | null;
        };
        ComputedFields: "offer_on_sale";
        Insert: {
          active?: boolean;
          addon_id?: string | null;
          amount: number;
          capacity?: number | null;
          created_at?: string;
          currency: string;
          ends_at?: string | null;
          id?: string;
          label?: string;
          org_id: string;
          sort?: number;
          starts_at?: string | null;
          stripe_price_id?: string | null;
          tier_id?: string | null;
        };
        Update: {
          active?: boolean;
          addon_id?: string | null;
          amount?: number;
          capacity?: number | null;
          created_at?: string;
          currency?: string;
          ends_at?: string | null;
          id?: string;
          label?: string;
          org_id?: string;
          sort?: number;
          starts_at?: string | null;
          stripe_price_id?: string | null;
          tier_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "offer_addon_id_fkey";
            columns: ["addon_id"];
            isOneToOne: false;
            referencedRelation: "addon";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "offer_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "offer_tier_id_fkey";
            columns: ["tier_id"];
            isOneToOne: false;
            referencedRelation: "registration_tier";
            referencedColumns: ["id"];
          },
        ];
      };
      org_invite: {
        Row: {
          access: Database["public"]["Enums"]["member_access"];
          created_at: string;
          email: string;
          fname: string | null;
          invited_by: string | null;
          lname: string | null;
          org_id: string;
        };
        ComputedFields: never;
        Insert: {
          access?: Database["public"]["Enums"]["member_access"];
          created_at?: string;
          email: string;
          fname?: string | null;
          invited_by?: string | null;
          lname?: string | null;
          org_id: string;
        };
        Update: {
          access?: Database["public"]["Enums"]["member_access"];
          created_at?: string;
          email?: string;
          fname?: string | null;
          invited_by?: string | null;
          lname?: string | null;
          org_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "org_invite_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      organization: {
        Row: {
          banner_alt: string | null;
          banner_path: string | null;
          base_url: string;
          conference_date: string | null;
          cre_ts: string;
          currency: string;
          id: string;
          is_platform: boolean;
          name: string;
          registration_start_date: string | null;
          short_name: string;
          short_name_label: string;
          theme: NonNullable<Json>;
          timezone: string;
        };
        ComputedFields: never;
        Insert: {
          banner_alt?: string | null;
          banner_path?: string | null;
          base_url: string;
          conference_date?: string | null;
          cre_ts?: string;
          currency?: string;
          id?: string;
          is_platform?: boolean;
          name: string;
          registration_start_date?: string | null;
          short_name: string;
          short_name_label: string;
          theme?: NonNullable<Json>;
          timezone?: string;
        };
        Update: {
          banner_alt?: string | null;
          banner_path?: string | null;
          base_url?: string;
          conference_date?: string | null;
          cre_ts?: string;
          currency?: string;
          id?: string;
          is_platform?: boolean;
          name?: string;
          registration_start_date?: string | null;
          short_name?: string;
          short_name_label?: string;
          theme?: NonNullable<Json>;
          timezone?: string;
        };
        Relationships: [
          {
            foreignKeyName: "organization_currency_fkey";
            columns: ["currency"];
            isOneToOne: false;
            referencedRelation: "currency";
            referencedColumns: ["code"];
          },
        ];
      };
      organization_alias: {
        Row: {
          created_at: string;
          org_id: string;
          short_name: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          org_id: string;
          short_name: string;
        };
        Update: {
          created_at?: string;
          org_id?: string;
          short_name?: string;
        };
        Relationships: [
          {
            foreignKeyName: "organization_alias_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      plan_limits: {
        Row: {
          admin_seats: number | null;
          forms: number | null;
          max_file_size: number | null;
          max_video_size: number | null;
          members: number | null;
          registrations: number | null;
          tier: string;
          upload_storage: number | null;
          video_storage: number | null;
        };
        ComputedFields: never;
        Insert: {
          admin_seats?: number | null;
          forms?: number | null;
          max_file_size?: number | null;
          max_video_size?: number | null;
          members?: number | null;
          registrations?: number | null;
          tier: string;
          upload_storage?: number | null;
          video_storage?: number | null;
        };
        Update: {
          admin_seats?: number | null;
          forms?: number | null;
          max_file_size?: number | null;
          max_video_size?: number | null;
          members?: number | null;
          registrations?: number | null;
          tier?: string;
          upload_storage?: number | null;
          video_storage?: number | null;
        };
        Relationships: [];
      };
      plan_settings: {
        Row: {
          key: string;
          value: number;
        };
        ComputedFields: never;
        Insert: {
          key: string;
          value: number;
        };
        Update: {
          key?: string;
          value?: number;
        };
        Relationships: [];
      };
      protected_email: {
        Row: {
          email: string;
        };
        ComputedFields: never;
        Insert: {
          email: string;
        };
        Update: {
          email?: string;
        };
        Relationships: [];
      };
      raw_registration: {
        Row: {
          created_at: string;
          email: string;
          fname: string;
          institution: string;
          lname: string;
          org_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          fname: string;
          institution?: string;
          lname: string;
          org_id?: string;
        };
        Update: {
          created_at?: string;
          email?: string;
          fname?: string;
          institution?: string;
          lname?: string;
          org_id?: string;
        };
        Relationships: [];
      };
      registration: {
        Row: {
          amount_refunded: number;
          amount_total: number;
          checkout_session: string | null;
          created_at: string;
          currency: string | null;
          cycle: string | null;
          fee: number | null;
          id: string;
          net: number | null;
          note: string;
          org_id: string;
          paid_at: string | null;
          payment_intent: string | null;
          payment_method: string | null;
          source: string;
          status: Database["public"]["Enums"]["registration_status"];
          tier_id: string | null;
          tier_name: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount_refunded?: number;
          amount_total?: number;
          checkout_session?: string | null;
          created_at?: string;
          currency?: string | null;
          cycle?: string | null;
          fee?: number | null;
          id?: string;
          net?: number | null;
          note?: string;
          org_id: string;
          paid_at?: string | null;
          payment_intent?: string | null;
          payment_method?: string | null;
          source?: string;
          status?: Database["public"]["Enums"]["registration_status"];
          tier_id?: string | null;
          tier_name?: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          amount_refunded?: number;
          amount_total?: number;
          checkout_session?: string | null;
          created_at?: string;
          currency?: string | null;
          cycle?: string | null;
          fee?: number | null;
          id?: string;
          net?: number | null;
          note?: string;
          org_id?: string;
          paid_at?: string | null;
          payment_intent?: string | null;
          payment_method?: string | null;
          source?: string;
          status?: Database["public"]["Enums"]["registration_status"];
          tier_id?: string | null;
          tier_name?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "registration_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "registration_tier_id_fkey";
            columns: ["tier_id"];
            isOneToOne: false;
            referencedRelation: "registration_tier";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "registration_user_id_org_id_fkey";
            columns: ["user_id", "org_id"];
            isOneToOne: false;
            referencedRelation: "member";
            referencedColumns: ["user_id", "org_id"];
          },
        ];
      };
      registration_item: {
        Row: {
          addon_id: string | null;
          amount: number;
          checkout_session: string | null;
          created_at: string;
          currency: string | null;
          id: string;
          kind: string;
          name: string;
          offer_id: string | null;
          org_id: string;
          quantity: number;
          registration_id: string;
          status: string;
          tier_id: string | null;
          unit_amount: number;
        };
        ComputedFields: never;
        Insert: {
          addon_id?: string | null;
          amount?: number;
          checkout_session?: string | null;
          created_at?: string;
          currency?: string | null;
          id?: string;
          kind: string;
          name?: string;
          offer_id?: string | null;
          org_id: string;
          quantity?: number;
          registration_id: string;
          status?: string;
          tier_id?: string | null;
          unit_amount?: number;
        };
        Update: {
          addon_id?: string | null;
          amount?: number;
          checkout_session?: string | null;
          created_at?: string;
          currency?: string | null;
          id?: string;
          kind?: string;
          name?: string;
          offer_id?: string | null;
          org_id?: string;
          quantity?: number;
          registration_id?: string;
          status?: string;
          tier_id?: string | null;
          unit_amount?: number;
        };
        Relationships: [
          {
            foreignKeyName: "registration_item_addon_id_fkey";
            columns: ["addon_id"];
            isOneToOne: false;
            referencedRelation: "addon";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "registration_item_offer_id_fkey";
            columns: ["offer_id"];
            isOneToOne: false;
            referencedRelation: "offer";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "registration_item_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "registration_item_registration_id_fkey";
            columns: ["registration_id"];
            isOneToOne: false;
            referencedRelation: "registration";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "registration_item_tier_id_fkey";
            columns: ["tier_id"];
            isOneToOne: false;
            referencedRelation: "registration_tier";
            referencedColumns: ["id"];
          },
        ];
      };
      registration_tier: {
        Row: {
          access_code: string | null;
          active: boolean;
          capacity: number | null;
          created_at: string;
          description: string;
          id: string;
          name: string;
          org_id: string;
          sort: number;
          stripe_product_id: string | null;
          updated_at: string;
          visibility: string;
        };
        ComputedFields: never;
        Insert: {
          access_code?: string | null;
          active?: boolean;
          capacity?: number | null;
          created_at?: string;
          description?: string;
          id?: string;
          name: string;
          org_id: string;
          sort?: number;
          stripe_product_id?: string | null;
          updated_at?: string;
          visibility?: string;
        };
        Update: {
          access_code?: string | null;
          active?: boolean;
          capacity?: number | null;
          created_at?: string;
          description?: string;
          id?: string;
          name?: string;
          org_id?: string;
          sort?: number;
          stripe_product_id?: string | null;
          updated_at?: string;
          visibility?: string;
        };
        Relationships: [
          {
            foreignKeyName: "registration_tier_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      schedule_room: {
        Row: {
          created_at: string;
          id: string;
          name: string;
          org_id: string;
          sort: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          name: string;
          org_id: string;
          sort?: number;
        };
        Update: {
          created_at?: string;
          id?: string;
          name?: string;
          org_id?: string;
          sort?: number;
        };
        Relationships: [
          {
            foreignKeyName: "schedule_room_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      schedule_session: {
        Row: {
          created_at: string;
          description: string;
          ends_at: string | null;
          id: string;
          kind: string;
          org_id: string;
          published: boolean;
          published_at: string | null;
          room_id: string | null;
          starts_at: string | null;
          submission_id: string | null;
          title: string;
          track_id: string | null;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string;
          ends_at?: string | null;
          id?: string;
          kind?: string;
          org_id: string;
          published?: boolean;
          published_at?: string | null;
          room_id?: string | null;
          starts_at?: string | null;
          submission_id?: string | null;
          title: string;
          track_id?: string | null;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          description?: string;
          ends_at?: string | null;
          id?: string;
          kind?: string;
          org_id?: string;
          published?: boolean;
          published_at?: string | null;
          room_id?: string | null;
          starts_at?: string | null;
          submission_id?: string | null;
          title?: string;
          track_id?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "schedule_session_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "schedule_session_room_fk";
            columns: ["room_id", "org_id"];
            isOneToOne: false;
            referencedRelation: "schedule_room";
            referencedColumns: ["id", "org_id"];
          },
          {
            foreignKeyName: "schedule_session_submission_id_fkey";
            columns: ["submission_id"];
            isOneToOne: false;
            referencedRelation: "submission";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "schedule_session_track_fk";
            columns: ["track_id", "org_id"];
            isOneToOne: false;
            referencedRelation: "schedule_track";
            referencedColumns: ["id", "org_id"];
          },
        ];
      };
      schedule_session_speaker: {
        Row: {
          id: string;
          member_user_id: string | null;
          org_id: string;
          session_id: string;
          snapshot: NonNullable<Json>;
          sort: number;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          member_user_id?: string | null;
          org_id: string;
          session_id: string;
          snapshot?: NonNullable<Json>;
          sort?: number;
        };
        Update: {
          id?: string;
          member_user_id?: string | null;
          org_id?: string;
          session_id?: string;
          snapshot?: NonNullable<Json>;
          sort?: number;
        };
        Relationships: [
          {
            foreignKeyName: "schedule_session_speaker_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "schedule_speaker_member_fk";
            columns: ["member_user_id", "org_id"];
            isOneToOne: false;
            referencedRelation: "member";
            referencedColumns: ["user_id", "org_id"];
          },
          {
            foreignKeyName: "schedule_speaker_session_fk";
            columns: ["session_id", "org_id"];
            isOneToOne: false;
            referencedRelation: "schedule_session";
            referencedColumns: ["id", "org_id"];
          },
        ];
      };
      schedule_track: {
        Row: {
          color: string;
          created_at: string;
          id: string;
          name: string;
          org_id: string;
          sort: number;
        };
        ComputedFields: never;
        Insert: {
          color?: string;
          created_at?: string;
          id?: string;
          name: string;
          org_id: string;
          sort?: number;
        };
        Update: {
          color?: string;
          created_at?: string;
          id?: string;
          name?: string;
          org_id?: string;
          sort?: number;
        };
        Relationships: [
          {
            foreignKeyName: "schedule_track_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
      stored_file: {
        Row: {
          content_type: string | null;
          created_at: string;
          id: string;
          key: string;
          kind: string;
          org_id: string;
          size_bytes: number;
          slot: number | null;
          status: string;
          stored_at: string | null;
          submission_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          content_type?: string | null;
          created_at?: string;
          id?: string;
          key: string;
          kind: string;
          org_id: string;
          size_bytes: number;
          slot?: number | null;
          status?: string;
          stored_at?: string | null;
          submission_id?: string | null;
        };
        Update: {
          content_type?: string | null;
          created_at?: string;
          id?: string;
          key?: string;
          kind?: string;
          org_id?: string;
          size_bytes?: number;
          slot?: number | null;
          status?: string;
          stored_at?: string | null;
          submission_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "stored_file_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "stored_file_submission_id_fkey";
            columns: ["submission_id"];
            isOneToOne: false;
            referencedRelation: "submission";
            referencedColumns: ["id"];
          },
        ];
      };
      submission: {
        Row: {
          created_at: string;
          data: NonNullable<Json>;
          form_id: string;
          id: string;
          is_repeat: boolean;
          payment_session: string | null;
          payment_status: string | null;
          updated_at: string;
          uploads: string[] | null;
          user_id: string | null;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          data: NonNullable<Json>;
          form_id: string;
          id?: string;
          is_repeat?: boolean;
          payment_session?: string | null;
          payment_status?: string | null;
          updated_at?: string;
          uploads?: string[] | null;
          user_id?: string | null;
          version?: number;
        };
        Update: {
          created_at?: string;
          data?: NonNullable<Json>;
          form_id?: string;
          id?: string;
          is_repeat?: boolean;
          payment_session?: string | null;
          payment_status?: string | null;
          updated_at?: string;
          uploads?: string[] | null;
          user_id?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "submission_form_id_fkey";
            columns: ["form_id"];
            isOneToOne: false;
            referencedRelation: "form";
            referencedColumns: ["id"];
          },
        ];
      };
      submission_version: {
        Row: {
          data: NonNullable<Json>;
          saved_at: string;
          submission_id: string;
          superseded_at: string;
          uploads: string[] | null;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          data: NonNullable<Json>;
          saved_at: string;
          submission_id: string;
          superseded_at?: string;
          uploads?: string[] | null;
          version: number;
        };
        Update: {
          data?: NonNullable<Json>;
          saved_at?: string;
          submission_id?: string;
          superseded_at?: string;
          uploads?: string[] | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "submission_version_submission_id_fkey";
            columns: ["submission_id"];
            isOneToOne: false;
            referencedRelation: "submission";
            referencedColumns: ["id"];
          },
        ];
      };
      test_org_limits: {
        Row: {
          max_file_size: number;
          max_video_size: number;
          only_row: boolean;
          upload_storage: number;
          video_storage: number;
        };
        ComputedFields: never;
        Insert: {
          max_file_size: number;
          max_video_size: number;
          only_row?: boolean;
          upload_storage: number;
          video_storage: number;
        };
        Update: {
          max_file_size?: number;
          max_video_size?: number;
          only_row?: boolean;
          upload_storage?: number;
          video_storage?: number;
        };
        Relationships: [];
      };
      videos: {
        Row: {
          content_type: string | null;
          created_at: string;
          created_by: string | null;
          date: string;
          id: number;
          org_id: string;
          path: string | null;
          size_bytes: number | null;
          source: string;
          status: string;
          storage_key: string | null;
          title: string;
          upload_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          content_type?: string | null;
          created_at?: string;
          created_by?: string | null;
          date: string;
          id?: number;
          org_id?: string;
          path?: string | null;
          size_bytes?: number | null;
          source?: string;
          status?: string;
          storage_key?: string | null;
          title: string;
          upload_id?: string | null;
        };
        Update: {
          content_type?: string | null;
          created_at?: string;
          created_by?: string | null;
          date?: string;
          id?: number;
          org_id?: string;
          path?: string | null;
          size_bytes?: number | null;
          source?: string;
          status?: string;
          storage_key?: string | null;
          title?: string;
          upload_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "videos_org_id_fkey";
            columns: ["org_id"];
            isOneToOne: false;
            referencedRelation: "organization";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      platform_meta: {
        Row: {
          organization: Json | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
    };
    Functions: {
      account_exists: { Args: { p_email: string }; Returns: boolean };
      addon_taken: { Args: { p_addon: string }; Returns: number };
      append_current_year_to_attended: {
        Args: { target_user: string };
        Returns: {
          access: Database["public"]["Enums"]["member_access"];
          attended: number[];
          created_at: string | null;
          email: string | null;
          fname: string;
          institution: string;
          lname: string;
          org_id: string;
          updated_at: string | null;
          user_id: string;
        };
        SetofOptions: {
          from: "*";
          to: "member";
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      apply_checkout: {
        Args: {
          p_amount_total?: number;
          p_currency?: string;
          p_email: string;
          p_fee?: number;
          p_fname?: string;
          p_institution?: string;
          p_items: Json;
          p_lname?: string;
          p_method?: string;
          p_net?: number;
          p_notify?: boolean;
          p_org: string;
          p_paid_at?: string;
          p_payment_intent?: string;
          p_session: string;
          p_status: string;
          p_user?: string;
        };
        Returns: string;
      };
      apply_org_invites: {
        Args: { p_email: string; p_user_id: string };
        Returns: undefined;
      };
      apply_pass_purchase: {
        Args: {
          p_org: string;
          p_purchased_at: string;
          p_type: Database["public"]["Enums"]["subscription_type"];
          p_upgrade?: boolean;
        };
        Returns: boolean;
      };
      attach_checkout_hold: {
        Args: { p_hold: string; p_session: string };
        Returns: undefined;
      };
      branding_org: { Args: { p_name: string }; Returns: string };
      can_read_submission_history: {
        Args: { p_submission: string };
        Returns: boolean;
      };
      catalog: { Args: { p_code?: string; p_org: string }; Returns: Json };
      catalog_code_valid: {
        Args: { p_code: string; p_org: string };
        Returns: boolean;
      };
      check_form_uploads: {
        Args: { p_form: string; p_sizes: number[] };
        Returns: string[];
      };
      checkout_guard: {
        Args: {
          p_addons: Json;
          p_code?: string;
          p_email: string;
          p_org: string;
          p_tier_offer: string;
          p_user: string;
        };
        Returns: string;
      };
      cleanup_mail_queue_logs: {
        Args: Record<PropertyKey, never>;
        Returns: number;
      };
      confirm_submission_upload: {
        Args: { p_size: number; p_slot: number; p_submission: string };
        Returns: string;
      };
      connect_catalog: { Args: { p_account: string }; Returns: Json };
      contrast_ratio: { Args: { p_a: string; p_b: string }; Returns: number };
      create_organization: {
        Args: { p_base_url: string; p_name: string; p_short_name: string };
        Returns: {
          base_url: string;
          id: string;
          name: string;
          short_name: string;
        }[];
      };
      current_cycle: { Args: { p_org: string }; Returns: string };
      current_registration: {
        Args: { p_email?: string; p_org: string; p_user?: string };
        Returns: {
          amount_refunded: number;
          amount_total: number;
          checkout_session: string | null;
          created_at: string;
          currency: string | null;
          cycle: string | null;
          fee: number | null;
          id: string;
          net: number | null;
          note: string;
          org_id: string;
          paid_at: string | null;
          payment_intent: string | null;
          payment_method: string | null;
          source: string;
          status: Database["public"]["Enums"]["registration_status"];
          tier_id: string | null;
          tier_name: string;
          updated_at: string;
          user_id: string;
        };
        SetofOptions: {
          from: "*";
          to: "registration";
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      decrement_jsonb_int_key: {
        Args: {
          p_column: string;
          p_delta?: number;
          p_floor?: number;
          p_key: string;
          p_pk_column: string;
          p_pk_value: string;
          p_table: string;
        };
        Returns: undefined;
      };
      dequeue_and_run_email_jobs: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      email_status: {
        Args: { p_email: string; p_org: string };
        Returns: string;
      };
      enqueue_email: { Args: { p_job: Json }; Returns: undefined };
      file_cleanup: { Args: Record<PropertyKey, never>; Returns: undefined };
      file_cleanup_scan: {
        Args: { p_after?: string; p_limit?: number };
        Returns: {
          created_at: string;
          id: string;
          key: string;
          kind: string;
          org_id: string;
          referenced: boolean;
          size_bytes: number;
          status: string;
        }[];
      };
      form_dropzone_count: { Args: { p_schema: string }; Returns: number };
      form_plan_ok: { Args: { p_form: string }; Returns: boolean };
      form_upload_org: { Args: { p_form: string }; Returns: string };
      founding_spots: {
        Args: Record<PropertyKey, never>;
        Returns: {
          capacity: number;
          taken: number;
        }[];
      };
      get_submission: {
        Args: { p_submission_id: string };
        Returns: {
          id: string;
          member: Json;
          submission: Json;
        }[];
      };
      get_submissions: {
        Args: { p_form_id: string };
        Returns: {
          id: string;
          member: Json;
          submission: Json;
        }[];
      };
      get_user_id: { Args: Record<PropertyKey, never>; Returns: string };
      get_user_org_id: { Args: Record<PropertyKey, never>; Returns: string };
      hex_luminance: { Args: { p_hex: string }; Returns: number };
      increment_jsonb_int_key: {
        Args: {
          p_column: string;
          p_delta?: number;
          p_key: string;
          p_pk_column: string;
          p_pk_value: string;
          p_table: string;
        };
        Returns: undefined;
      };
      invite_member: {
        Args: {
          p_access: Database["public"]["Enums"]["member_access"];
          p_email: string;
          p_fname: string;
          p_lname: string;
          p_org: string;
        };
        Returns: string;
      };
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean };
      is_org_admin: { Args: { p_org: string }; Returns: boolean };
      is_org_member: { Args: { p_org: string }; Returns: boolean };
      is_suite_owner: { Args: { p_user: string }; Returns: boolean };
      is_trusted_writer: { Args: Record<PropertyKey, never>; Returns: boolean };
      is_valid_timezone: { Args: { p_tz: string }; Returns: boolean };
      join_org: {
        Args: {
          p_fname?: string;
          p_institution?: string;
          p_lname?: string;
          p_org: string;
          p_user_id: string;
        };
        Returns: {
          access: Database["public"]["Enums"]["member_access"];
          user_id: string;
        }[];
      };
      mark_founder: { Args: { p_org: string }; Returns: undefined };
      member_paid_this_cycle: {
        Args: { p_email?: string; p_org: string; p_user_id?: string };
        Returns: boolean;
      };
      members_registration: {
        Args: { p_org: string };
        Returns: {
          addons: Json;
          amount_refunded: number;
          amount_total: number;
          currency: string;
          note: string;
          paid_at: string;
          registration_id: string;
          source: string;
          status: string;
          tier_name: string;
          user_id: string;
        }[];
      };
      my_membership: {
        Args: { p_org: string };
        Returns: {
          access: Database["public"]["Enums"]["member_access"];
          addons: Json;
          ever_registered: boolean;
          paid_this_cycle: boolean;
          registration_id: string;
          registration_open: boolean;
          registration_status: Database["public"]["Enums"]["registration_status"];
          tier_id: string;
          tier_name: string;
        }[];
      };
      notify_payment_failed: {
        Args: { p_email: string; p_org: string };
        Returns: undefined;
      };
      offer_on_sale: {
        Args: {
          o: Omit<
            Database["public"]["Tables"]["offer"]["Row"],
            Database["public"]["Tables"]["offer"]["ComputedFields"]
          >;
        };
        Returns: boolean;
      };
      offer_taken: { Args: { p_offer: string }; Returns: number };
      org_admin_seats_full: { Args: { p_org: string }; Returns: boolean };
      org_banner_bytes: { Args: { p_org: string }; Returns: number };
      org_forms_full: { Args: { p_org: string }; Returns: boolean };
      org_is_test: { Args: { p_org: string }; Returns: boolean };
      org_members_full: { Args: { p_org: string }; Returns: boolean };
      org_plan_limits: {
        Args: { p_org: string };
        Returns: {
          admin_seats: number | null;
          forms: number | null;
          max_file_size: number | null;
          max_video_size: number | null;
          members: number | null;
          registrations: number | null;
          tier: string;
          upload_storage: number | null;
          video_storage: number | null;
        };
        SetofOptions: {
          from: "*";
          to: "plan_limits";
          isOneToOne: true;
          isSetofReturn: false;
        };
      };
      org_plan_ok: { Args: { p_org: string }; Returns: boolean };
      org_registrations_full: { Args: { p_org: string }; Returns: boolean };
      org_subscription_active: { Args: { p_org: string }; Returns: boolean };
      org_tier: { Args: { p_org: string }; Returns: string };
      org_upload_bytes: {
        Args: { p_exclude?: string; p_org: string };
        Returns: number;
      };
      org_usage_value: {
        Args: { p_key: string; p_org: string };
        Returns: number;
      };
      org_video_bytes: {
        Args: { p_exclude?: number; p_org: string };
        Returns: number;
      };
      patch_jsonb_key: {
        Args: {
          p_column: string;
          p_key: string;
          p_pk_column: string;
          p_pk_value: string;
          p_table: string;
          p_value: Json;
        };
        Returns: undefined;
      };
      pending_invites: {
        Args: { p_org: string };
        Returns: {
          invited_at: string;
          last_resent_at: string;
          user_id: string;
        }[];
      };
      pending_payment_exists: {
        Args: { p_email: string; p_form: string; p_user?: string };
        Returns: boolean;
      };
      price_amount_guard: {
        Args: { p_amount: number; p_check_minimum?: boolean; p_org: string };
        Returns: string;
      };
      public_schedule: { Args: { p_org: string }; Returns: Json };
      queue_member_email: {
        Args: { p_email: string; p_job: Json; p_org: string };
        Returns: undefined;
      };
      queue_registration_receipt: {
        Args: { p_amount?: number; p_reg: string; p_session?: string };
        Returns: undefined;
      };
      reconcile_upload_storage: {
        Args: Record<PropertyKey, never>;
        Returns: number;
      };
      record_registration: {
        Args: {
          p_addons?: Json;
          p_amount?: number;
          p_note?: string;
          p_org: string;
          p_status: string;
          p_tier: string;
          p_user: string;
        };
        Returns: string;
      };
      refresh_platform_meta: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      refund_checkout: {
        Args: {
          p_amount_refunded: number;
          p_full: boolean;
          p_org: string;
          p_session: string;
        };
        Returns: string;
      };
      registration_guard: {
        Args: { p_email?: string; p_org: string; p_user_id?: string };
        Returns: string;
      };
      registration_holds_place: {
        Args: { p_status: Database["public"]["Enums"]["registration_status"] };
        Returns: boolean;
      };
      registration_open: {
        Args: { p_on?: string; p_org: string };
        Returns: boolean;
      };
      registration_overview: { Args: { p_org: string }; Returns: Json };
      release_checkout_hold: {
        Args: { p_hold?: string; p_session?: string };
        Returns: undefined;
      };
      request_form_upload: {
        Args: {
          p_content_type?: string;
          p_form: string;
          p_size: number;
          p_slot: number;
          p_submission: string;
        };
        Returns: Json;
      };
      resend_invite: { Args: { p_org: string; p_user: string }; Returns: Json };
      reserve_banner: {
        Args: {
          p_content_type?: string;
          p_key: string;
          p_org: string;
          p_size: number;
        };
        Returns: undefined;
      };
      reserve_checkout: {
        Args: {
          p_addons: Json;
          p_code?: string;
          p_email: string;
          p_minutes?: number;
          p_org: string;
          p_tier_offer: string;
          p_user: string;
        };
        Returns: string;
      };
      reserved_form_short_names: {
        Args: Record<PropertyKey, never>;
        Returns: string[];
      };
      reserved_short_names: {
        Args: Record<PropertyKey, never>;
        Returns: string[];
      };
      reset_demo_org: { Args: { p_org: string }; Returns: Json };
      reset_demo_orgs: { Args: Record<PropertyKey, never>; Returns: Json };
      reset_registrations: { Args: { p_org: string }; Returns: undefined };
      resolve_dashboard_org: {
        Args: { p_ref: string };
        Returns: {
          is_alias: boolean;
          org_id: string;
          short_name: string;
        }[];
      };
      resolve_form: {
        Args: { p_name: string; p_org: string };
        Returns: {
          form_id: string;
          is_alias: boolean;
          short_name: string;
        }[];
      };
      resolve_org: {
        Args: { p_name: string };
        Returns: {
          is_alias: boolean;
          org_id: string;
          short_name: string;
        }[];
      };
      roll_registration_year: { Args: { p_org: string }; Returns: boolean };
      schedule_conflicts: {
        Args: { p_org: string };
        Returns: {
          kind: string;
          session_a: string;
          session_b: string;
          who: string;
        }[];
      };
      schedule_feed_token: { Args: { p_org: string }; Returns: string };
      schedule_member_for: {
        Args: { p_email: string; p_org: string };
        Returns: string;
      };
      schedule_promote_submission: {
        Args: { p_submission: string };
        Returns: string;
      };
      schedule_proposals: {
        Args: { p_org: string };
        Returns: {
          chair: string;
          submission_id: string;
          title: string;
        }[];
      };
      schedule_save_session: {
        Args: { p_org: string; p_session: Json };
        Returns: string;
      };
      schedule_set_agenda: {
        Args: { p_ids: string[]; p_org: string };
        Returns: number;
      };
      schedule_speaker_status: {
        Args: { p_org: string };
        Returns: {
          linked: boolean;
          paid_this_cycle: boolean;
          session_id: string;
          speaker_id: string;
        }[];
      };
      send_email: { Args: { event: Json }; Returns: Json };
      set_registration_money: {
        Args: {
          p_fee: number;
          p_method?: string;
          p_net: number;
          p_org: string;
          p_session: string;
        };
        Returns: boolean;
      };
      set_submission_payment: {
        Args: { p_org: string; p_session: string; p_status: string };
        Returns: number;
      };
      set_upload_storage: {
        Args: { p_bytes: number; p_org: string };
        Returns: undefined;
      };
      submission_files: {
        Args: { p_form: string };
        Returns: {
          mimetype: string;
          name: string;
        }[];
      };
      submission_history: {
        Args: { p_submission: string };
        Returns: {
          data: Json;
          is_current: boolean;
          saved_at: string;
          uploads: string[];
          version: number;
        }[];
      };
      suggest_form_short_name: {
        Args: { p_form?: string; p_org: string; p_text: string };
        Returns: string;
      };
      suggest_short_name: {
        Args: { p_org?: string; p_text: string };
        Returns: string;
      };
      sync_connect_catalog: {
        Args: { p_account: string; p_prices: Json; p_products: Json };
        Returns: undefined;
      };
      sync_member_from_registration: {
        Args: { p_reg: string };
        Returns: undefined;
      };
      theme_valid: { Args: { p_theme: Json }; Returns: boolean };
      tier_taken: { Args: { p_tier: string }; Returns: number };
      transaction_summary: {
        Args: { p_cycle_only?: boolean; p_org: string };
        Returns: Json;
      };
      update_fname: { Args: { new_fname: string }; Returns: undefined };
      update_lname: { Args: { new_lname: string }; Returns: undefined };
      upload_guard: {
        Args: { p_exclude?: string; p_org: string; p_size: number };
        Returns: string;
      };
      upsert_submission: {
        Args: {
          p_data: Json;
          p_form_id: string;
          p_submission_id?: string;
          p_user_id: string;
        };
        Returns: {
          data: Json;
          form_id: string;
          id: string;
          updated_at: string;
          user_id: string;
        }[];
      };
      upsert_submission_unauthed: {
        Args: {
          p_form_id: string;
          p_org_id: string;
          p_paid?: boolean;
          p_submission: Json;
          p_user_json: Json;
        };
        Returns: {
          out_form_id: string;
          out_user_id: string;
          submission_data: Json;
          submission_id: string;
          submission_updated_at: string;
        }[];
      };
      video_drive_ok: { Args: { p_url: string }; Returns: boolean };
      video_embed_url: { Args: { p_url: string }; Returns: string };
      video_upload_guard: {
        Args: { p_exclude?: number; p_org: string; p_size: number };
        Returns: string;
      };
      video_usage: {
        Args: { p_org: string };
        Returns: {
          max_file: number;
          storage_limit: number;
          used: number;
        }[];
      };
    };
    Enums: {
      addon_category:
        | "excursion"
        | "food"
        | "transport"
        | "workshop"
        | "merchandise"
        | "other";
      email_status: "pending" | "processing" | "success" | "failed";
      form_type: "abstract" | "session" | "general" | "registration";
      member_access: "admin" | "member";
      registration_status:
        | "pending"
        | "paid"
        | "failed"
        | "refunded"
        | "partially_refunded"
        | "cancelled"
        | "comp";
      subscription_type:
        | "professional_monthly"
        | "professional_annual"
        | "frontier_monthly"
        | "frontier_annual"
        | "advanced_monthly"
        | "advanced_annual"
        | "event_pass"
        | "enterprise"
        | "starter_pass"
        | "essentials_pass"
        | "professional_pass"
        | "frontier_pass";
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      addon_category: [
        "excursion",
        "food",
        "transport",
        "workshop",
        "merchandise",
        "other",
      ],
      email_status: ["pending", "processing", "success", "failed"],
      form_type: ["abstract", "session", "general", "registration"],
      member_access: ["admin", "member"],
      registration_status: [
        "pending",
        "paid",
        "failed",
        "refunded",
        "partially_refunded",
        "cancelled",
        "comp",
      ],
      subscription_type: [
        "professional_monthly",
        "professional_annual",
        "frontier_monthly",
        "frontier_annual",
        "advanced_monthly",
        "advanced_annual",
        "event_pass",
        "enterprise",
        "starter_pass",
        "essentials_pass",
        "professional_pass",
        "frontier_pass",
      ],
    },
  },
} as const;
