export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          booking_code: string
          confirmation_sent_at: string | null
          created_at: string
          department_slug: string
          doctor_slug: string
          email: string | null
          id: string
          mode: string
          patient_age: number | null
          patient_id: string
          patient_name: string
          patient_phone: string
          payment_method: string
          problem: string | null
          reminder_sent_at: string | null
          slot_at: string
          status: string
          updated_at: string
        }
        Insert: {
          booking_code: string
          confirmation_sent_at?: string | null
          created_at?: string
          department_slug: string
          doctor_slug: string
          email?: string | null
          id?: string
          mode?: string
          patient_age?: number | null
          patient_id: string
          patient_name: string
          patient_phone: string
          payment_method?: string
          problem?: string | null
          reminder_sent_at?: string | null
          slot_at: string
          status?: string
          updated_at?: string
        }
        Update: {
          booking_code?: string
          confirmation_sent_at?: string | null
          created_at?: string
          department_slug?: string
          doctor_slug?: string
          email?: string | null
          id?: string
          mode?: string
          patient_age?: number | null
          patient_id?: string
          patient_name?: string
          patient_phone?: string
          payment_method?: string
          problem?: string | null
          reminder_sent_at?: string | null
          slot_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      doctor_schedules: {
        Row: {
          created_at: string
          doctor_id: string
          end_time: string
          id: string
          mode: string
          slot_minutes: number
          start_time: string
          weekday: number
        }
        Insert: {
          created_at?: string
          doctor_id: string
          end_time: string
          id?: string
          mode?: string
          slot_minutes?: number
          start_time: string
          weekday: number
        }
        Update: {
          created_at?: string
          doctor_id?: string
          end_time?: string
          id?: string
          mode?: string
          slot_minutes?: number
          start_time?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "doctor_schedules_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          available: boolean
          bio: string | null
          consultation_fee: number
          created_at: string
          department_slug: string
          id: string
          languages: string[]
          name: string
          photo_url: string | null
          rating: number
          slug: string
          specialization: string
          updated_at: string
          user_id: string | null
          years_experience: number
        }
        Insert: {
          available?: boolean
          bio?: string | null
          consultation_fee?: number
          created_at?: string
          department_slug: string
          id?: string
          languages?: string[]
          name: string
          photo_url?: string | null
          rating?: number
          slug: string
          specialization: string
          updated_at?: string
          user_id?: string | null
          years_experience?: number
        }
        Update: {
          available?: boolean
          bio?: string | null
          consultation_fee?: number
          created_at?: string
          department_slug?: string
          id?: string
          languages?: string[]
          name?: string
          photo_url?: string | null
          rating?: number
          slug?: string
          specialization?: string
          updated_at?: string
          user_id?: string | null
          years_experience?: number
        }
        Relationships: []
      }
      lab_reports: {
        Row: {
          ai_explanation: string | null
          ai_status: string
          ai_summary: string | null
          created_at: string
          file_url: string | null
          id: string
          lab_name: string | null
          patient_id: string
          report_date: string
          title: string
          updated_at: string
        }
        Insert: {
          ai_explanation?: string | null
          ai_status?: string
          ai_summary?: string | null
          created_at?: string
          file_url?: string | null
          id?: string
          lab_name?: string | null
          patient_id: string
          report_date?: string
          title: string
          updated_at?: string
        }
        Update: {
          ai_explanation?: string | null
          ai_status?: string
          ai_summary?: string | null
          created_at?: string
          file_url?: string | null
          id?: string
          lab_name?: string | null
          patient_id?: string
          report_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      lab_values: {
        Row: {
          created_at: string
          id: string
          marker: string
          reference_high: number | null
          reference_low: number | null
          report_id: string
          status: string
          unit: string | null
          value: number
        }
        Insert: {
          created_at?: string
          id?: string
          marker: string
          reference_high?: number | null
          reference_low?: number | null
          report_id: string
          status?: string
          unit?: string | null
          value: number
        }
        Update: {
          created_at?: string
          id?: string
          marker?: string
          reference_high?: number | null
          reference_low?: number | null
          report_id?: string
          status?: string
          unit?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "lab_values_report_id_fkey"
            columns: ["report_id"]
            isOneToOne: false
            referencedRelation: "lab_reports"
            referencedColumns: ["id"]
          },
        ]
      }
      pharmacy_order_items: {
        Row: {
          id: string
          name: string
          order_id: string
          product_id: string | null
          qty: number
          unit_price: number
        }
        Insert: {
          id?: string
          name: string
          order_id: string
          product_id?: string | null
          qty: number
          unit_price: number
        }
        Update: {
          id?: string
          name?: string
          order_id?: string
          product_id?: string | null
          qty?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "pharmacy_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "pharmacy_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pharmacy_order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "pharmacy_products"
            referencedColumns: ["id"]
          },
        ]
      }
      pharmacy_orders: {
        Row: {
          address: string
          created_at: string
          delivery_fee: number
          id: string
          notes: string | null
          order_code: string
          patient_id: string
          payment_status: string
          phone: string
          status: string
          stripe_session_id: string | null
          subtotal: number
          total: number
          tracking_status: string
          updated_at: string
        }
        Insert: {
          address: string
          created_at?: string
          delivery_fee?: number
          id?: string
          notes?: string | null
          order_code: string
          patient_id: string
          payment_status?: string
          phone: string
          status?: string
          stripe_session_id?: string | null
          subtotal: number
          total: number
          tracking_status?: string
          updated_at?: string
        }
        Update: {
          address?: string
          created_at?: string
          delivery_fee?: number
          id?: string
          notes?: string | null
          order_code?: string
          patient_id?: string
          payment_status?: string
          phone?: string
          status?: string
          stripe_session_id?: string | null
          subtotal?: number
          total?: number
          tracking_status?: string
          updated_at?: string
        }
        Relationships: []
      }
      pharmacy_products: {
        Row: {
          brand: string | null
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          name: string
          price: number
          requires_prescription: boolean
          slug: string
          stock: number
          updated_at: string
        }
        Insert: {
          brand?: string | null
          category: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          price: number
          requires_prescription?: boolean
          slug: string
          stock?: number
          updated_at?: string
        }
        Update: {
          brand?: string | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          requires_prescription?: boolean
          slug?: string
          stock?: number
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          address: string | null
          allergies: string | null
          blood_group: string | null
          chronic_conditions: string | null
          created_at: string
          date_of_birth: string | null
          emergency_contact: string | null
          full_name: string | null
          id: string
          phone: string | null
          photo_url: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          allergies?: string | null
          blood_group?: string | null
          chronic_conditions?: string | null
          created_at?: string
          date_of_birth?: string | null
          emergency_contact?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          photo_url?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          allergies?: string | null
          blood_group?: string | null
          chronic_conditions?: string | null
          created_at?: string
          date_of_birth?: string | null
          emergency_contact?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          photo_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      telemedicine_visits: {
        Row: {
          appointment_id: string | null
          created_at: string
          doctor_slug: string
          ended_at: string | null
          id: string
          patient_id: string
          prescription: Json | null
          questionnaire: Json | null
          room_name: string
          scheduled_at: string
          started_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          appointment_id?: string | null
          created_at?: string
          doctor_slug: string
          ended_at?: string | null
          id?: string
          patient_id: string
          prescription?: Json | null
          questionnaire?: Json | null
          room_name: string
          scheduled_at: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          doctor_slug?: string
          ended_at?: string | null
          id?: string
          patient_id?: string
          prescription?: Json | null
          questionnaire?: Json | null
          room_name?: string
          scheduled_at?: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "telemedicine_visits_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      current_doctor_slug: { Args: never; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "patient" | "doctor" | "admin" | "staff"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["patient", "doctor", "admin", "staff"],
    },
  },
} as const
