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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      admin_hifz_slots: {
        Row: {
          capacity: number
          created_at: string
          created_by: string
          end_time: string
          id: string
          notes: string | null
          slot_date: string
          start_time: string
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          created_at?: string
          created_by: string
          end_time: string
          id?: string
          notes?: string | null
          slot_date: string
          start_time: string
        }
        Update: {
          capacity?: number
          created_at?: string
          created_by?: string
          end_time?: string
          id?: string
          notes?: string | null
          slot_date?: string
          start_time?: string
        }
        Relationships: []
      }
      attendance: {
        Row: {
          created_at: string
          date: string
          id: string
          level: Database["public"]["Enums"]["class_level"]
          present: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          id?: string
          level: Database["public"]["Enums"]["class_level"]
          present?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          level?: Database["public"]["Enums"]["class_level"]
          present?: boolean
          user_id?: string
        }
        Relationships: []
      }
      cartoon_episodes: {
        Row: {
          created_at: string | null
          duration_minutes: number | null
          episode_number: number
          id: string
          is_free: boolean | null
          series_id: string
          sort_order: number | null
          title_ar: string | null
          title_fr: string | null
          youtube_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration_minutes?: number | null
          episode_number: number
          id?: string
          is_free?: boolean | null
          series_id: string
          sort_order?: number | null
          title_ar?: string | null
          title_fr?: string | null
          youtube_id: string
        }
        Update: {
          created_at?: string | null
          duration_minutes?: number | null
          episode_number?: number
          id?: string
          is_free?: boolean | null
          series_id?: string
          sort_order?: number | null
          title_ar?: string | null
          title_fr?: string | null
          youtube_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cartoon_episodes_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "cartoon_series"
            referencedColumns: ["id"]
          },
        ]
      }
      cartoon_series: {
        Row: {
          age_range: string | null
          created_at: string | null
          description_fr: string | null
          id: string
          is_active: boolean | null
          level: string | null
          sort_order: number | null
          title_ar: string
          title_fr: string
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          created_at?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean | null
          level?: string | null
          sort_order?: number | null
          title_ar: string
          title_fr: string
        }
        Update: {
          age_range?: string | null
          created_at?: string | null
          description_fr?: string | null
          id?: string
          is_active?: boolean | null
          level?: string | null
          sort_order?: number | null
          title_ar?: string
          title_fr?: string
        }
        Relationships: []
      }
      chat_conversations: {
        Row: {
          created_at: string
          id: string
          level: string
          messages: NonNullable<Json>
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          level?: string
          messages?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          level?: string
          messages?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      family_profiles: {
        Row: {
          avatar: string
          created_at: string
          display_name: string
          id: string
          level: string
          owner_id: string
          pin: string | null
        }
        ComputedFields: never
        Insert: {
          avatar?: string
          created_at?: string
          display_name: string
          id?: string
          level?: string
          owner_id: string
          pin?: string | null
        }
        Update: {
          avatar?: string
          created_at?: string
          display_name?: string
          id?: string
          level?: string
          owner_id?: string
          pin?: string | null
        }
        Relationships: []
      }
      hifz_applications: {
        Row: {
          contact: string
          created_at: string
          disponibilites: string
          id: string
          message: string | null
          niveau_arabe: string
          prenom: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact: string
          created_at?: string
          disponibilites: string
          id?: string
          message?: string | null
          niveau_arabe: string
          prenom: string
          status?: string
          updated_at?: string
        }
        Update: {
          contact?: string
          created_at?: string
          disponibilites?: string
          id?: string
          message?: string | null
          niveau_arabe?: string
          prenom?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      hifz_config: {
        Row: {
          created_at: string | null
          duration_months: number | null
          hizb_already_memo: number | null
          id: string
          start_date: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          duration_months?: number | null
          hizb_already_memo?: number | null
          id?: string
          start_date?: string | null
          student_id: string
        }
        Update: {
          created_at?: string | null
          duration_months?: number | null
          hizb_already_memo?: number | null
          id?: string
          start_date?: string | null
          student_id?: string
        }
        Relationships: []
      }
      hifz_evaluations: {
        Row: {
          evaluated_at: string | null
          fluidity: string | null
          hizb_number: number
          id: string
          niveau: string | null
          notes: string | null
          page_end: number | null
          page_start: number | null
          ready_to_advance: boolean | null
          session_id: string | null
          session_type: string
          status: string
          student_id: string
          surah_end: number | null
          surah_start: number | null
          teacher_id: string | null
          verse_end: number | null
          verse_start: number | null
          without_mushaf: boolean | null
        }
        ComputedFields: never
        Insert: {
          evaluated_at?: string | null
          fluidity?: string | null
          hizb_number: number
          id?: string
          niveau?: string | null
          notes?: string | null
          page_end?: number | null
          page_start?: number | null
          ready_to_advance?: boolean | null
          session_id?: string | null
          session_type?: string
          status: string
          student_id: string
          surah_end?: number | null
          surah_start?: number | null
          teacher_id?: string | null
          verse_end?: number | null
          verse_start?: number | null
          without_mushaf?: boolean | null
        }
        Update: {
          evaluated_at?: string | null
          fluidity?: string | null
          hizb_number?: number
          id?: string
          niveau?: string | null
          notes?: string | null
          page_end?: number | null
          page_start?: number | null
          ready_to_advance?: boolean | null
          session_id?: string | null
          session_type?: string
          status?: string
          student_id?: string
          surah_end?: number | null
          surah_start?: number | null
          teacher_id?: string | null
          verse_end?: number | null
          verse_start?: number | null
          without_mushaf?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "hifz_evaluations_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "hifz_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      hifz_mushaf_annotations: {
        Row: {
          annotated_image_url: string
          created_at: string
          created_by: string | null
          id: string
          note: string | null
          page_number: number
          session_id: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          annotated_image_url: string
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          page_number: number
          session_id?: string | null
          student_id: string
        }
        Update: {
          annotated_image_url?: string
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          page_number?: number
          session_id?: string | null
          student_id?: string
        }
        Relationships: []
      }
      hifz_sessions: {
        Row: {
          created_at: string | null
          id: string
          juz_number: number | null
          meet_link: string | null
          notes_eleve: string | null
          reschedule_initiated_by: string | null
          reschedule_message: string | null
          reschedule_proposed_date: string | null
          reschedule_proposed_time: string | null
          reschedule_requested_at: string | null
          reschedule_type: string | null
          session_date: string
          session_time: string
          session_type: string
          status: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          juz_number?: number | null
          meet_link?: string | null
          notes_eleve?: string | null
          reschedule_initiated_by?: string | null
          reschedule_message?: string | null
          reschedule_proposed_date?: string | null
          reschedule_proposed_time?: string | null
          reschedule_requested_at?: string | null
          reschedule_type?: string | null
          session_date: string
          session_time: string
          session_type?: string
          status?: string | null
          student_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          juz_number?: number | null
          meet_link?: string | null
          notes_eleve?: string | null
          reschedule_initiated_by?: string | null
          reschedule_message?: string | null
          reschedule_proposed_date?: string | null
          reschedule_proposed_time?: string | null
          reschedule_requested_at?: string | null
          reschedule_type?: string | null
          session_date?: string
          session_time?: string
          session_type?: string
          status?: string | null
          student_id?: string
        }
        Relationships: []
      }
      homework_assignments: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          due_date: string | null
          file_url: string | null
          id: string
          level: Database["public"]["Enums"]["class_level"]
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          due_date?: string | null
          file_url?: string | null
          id?: string
          level: Database["public"]["Enums"]["class_level"]
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          due_date?: string | null
          file_url?: string | null
          id?: string
          level?: Database["public"]["Enums"]["class_level"]
          title?: string
        }
        Relationships: []
      }
      homework_submissions: {
        Row: {
          created_at: string
          description: string | null
          feedback: string | null
          file_url: string | null
          grade: number | null
          graded_at: string | null
          id: string
          level: Database["public"]["Enums"]["class_level"]
          status: string
          submitted_at: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          feedback?: string | null
          file_url?: string | null
          grade?: number | null
          graded_at?: string | null
          id?: string
          level: Database["public"]["Enums"]["class_level"]
          status?: string
          submitted_at?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          feedback?: string | null
          file_url?: string | null
          grade?: number | null
          graded_at?: string | null
          id?: string
          level?: Database["public"]["Enums"]["class_level"]
          status?: string
          submitted_at?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed_at: string
          id: string
          lesson_id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          id?: string
          lesson_id: number
          user_id: string
        }
        Update: {
          completed_at?: string
          id?: string
          lesson_id?: number
          user_id?: string
        }
        Relationships: []
      }
      lesson_recordings: {
        Row: {
          audio_url: string
          created_at: string
          id: string
          lesson_number: number
          level: Database["public"]["Enums"]["class_level"]
          recorded_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_url: string
          created_at?: string
          id?: string
          lesson_number: number
          level: Database["public"]["Enums"]["class_level"]
          recorded_by: string
          updated_at?: string
        }
        Update: {
          audio_url?: string
          created_at?: string
          id?: string
          lesson_number?: number
          level?: Database["public"]["Enums"]["class_level"]
          recorded_by?: string
          updated_at?: string
        }
        Relationships: []
      }
      lessons: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          id: string
          lesson_number: number
          level: Database["public"]["Enums"]["class_level"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          lesson_number: number
          level: Database["public"]["Enums"]["class_level"]
          updated_at?: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          id?: string
          lesson_number?: number
          level?: Database["public"]["Enums"]["class_level"]
          updated_at?: string
        }
        Relationships: []
      }
      nouraniya_attendance: {
        Row: {
          behavior_rating: number | null
          created_at: string | null
          delay_minutes: number | null
          id: string
          note: string | null
          session_id: string
          status: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          behavior_rating?: number | null
          created_at?: string | null
          delay_minutes?: number | null
          id?: string
          note?: string | null
          session_id: string
          status?: string
          student_id: string
        }
        Update: {
          behavior_rating?: number | null
          created_at?: string | null
          delay_minutes?: number | null
          id?: string
          note?: string | null
          session_id?: string
          status?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_attendance_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "nouraniya_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nouraniya_attendance_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      nouraniya_enrollments: {
        Row: {
          enrolled_at: string | null
          group_id: string
          id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          enrolled_at?: string | null
          group_id: string
          id?: string
          student_id: string
        }
        Update: {
          enrolled_at?: string | null
          group_id?: string
          id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_enrollments_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "nouraniya_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nouraniya_enrollments_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      nouraniya_exercise_results: {
        Row: {
          completed_at: string | null
          dictation_answers: NonNullable<Json>
          dictation_score: number
          id: string
          mcq_answers: NonNullable<Json>
          mcq_score: number
          session_id: string
          student_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          dictation_answers?: NonNullable<Json>
          dictation_score?: number
          id?: string
          mcq_answers?: NonNullable<Json>
          mcq_score?: number
          session_id: string
          student_id: string
        }
        Update: {
          completed_at?: string | null
          dictation_answers?: NonNullable<Json>
          dictation_score?: number
          id?: string
          mcq_answers?: NonNullable<Json>
          mcq_score?: number
          session_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_exercise_results_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "nouraniya_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nouraniya_exercise_results_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      nouraniya_grades: {
        Row: {
          category: string
          comment: string | null
          created_at: string | null
          evaluation_date: string
          group_id: string
          id: string
          max_score: number
          score: number
          student_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          comment?: string | null
          created_at?: string | null
          evaluation_date: string
          group_id: string
          id?: string
          max_score?: number
          score: number
          student_id: string
        }
        Update: {
          category?: string
          comment?: string | null
          created_at?: string | null
          evaluation_date?: string
          group_id?: string
          id?: string
          max_score?: number
          score?: number
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_grades_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "nouraniya_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nouraniya_grades_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      nouraniya_groups: {
        Row: {
          active: boolean
          created_at: string | null
          day_of_week: string | null
          id: string
          level: string
          location: string | null
          name: string
          time_slot: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string | null
          day_of_week?: string | null
          id?: string
          level?: string
          location?: string | null
          name: string
          time_slot?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string | null
          day_of_week?: string | null
          id?: string
          level?: string
          location?: string | null
          name?: string
          time_slot?: string | null
        }
        Relationships: []
      }
      nouraniya_lessons: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          level: string
          order_index: number
          title: string
          title_ar: string | null
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          level?: string
          order_index: number
          title: string
          title_ar?: string | null
          youtube_url?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          level?: string
          order_index?: number
          title?: string
          title_ar?: string | null
          youtube_url?: string | null
        }
        Relationships: []
      }
      nouraniya_messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          read_at: string | null
          student_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          read_at?: string | null
          student_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          read_at?: string | null
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_messages_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      nouraniya_sessions: {
        Row: {
          created_at: string | null
          exercises: Json | null
          group_id: string
          homework_text: string | null
          id: string
          notes: string | null
          session_date: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          exercises?: Json | null
          group_id: string
          homework_text?: string | null
          id?: string
          notes?: string | null
          session_date: string
          title?: string | null
        }
        Update: {
          created_at?: string | null
          exercises?: Json | null
          group_id?: string
          homework_text?: string | null
          id?: string
          notes?: string | null
          session_date?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_sessions_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "nouraniya_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      nouraniya_student_progress: {
        Row: {
          id: string
          lesson_id: string
          status: string
          student_id: string
          teacher_appreciation: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          lesson_id: string
          status?: string
          student_id: string
          teacher_appreciation?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          lesson_id?: string
          status?: string
          student_id?: string
          teacher_appreciation?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_student_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "nouraniya_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      nouraniya_students: {
        Row: {
          created_at: string
          date_of_birth: string | null
          first_name: string
          id: string
          last_name: string
          level: string | null
          notes: string | null
          profile_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_of_birth?: string | null
          first_name: string
          id?: string
          last_name: string
          level?: string | null
          notes?: string | null
          profile_id?: string | null
        }
        Update: {
          created_at?: string
          date_of_birth?: string | null
          first_name?: string
          id?: string
          last_name?: string
          level?: string | null
          notes?: string | null
          profile_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nouraniya_students_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      parent_invites: {
        Row: {
          admin_note: string | null
          child_name: string
          child_profile_id: string
          created_at: string | null
          expires_at: string | null
          id: string
          parent_email: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          child_name: string
          child_profile_id: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          parent_email: string
          token?: string
          used_at?: string | null
        }
        Update: {
          admin_note?: string | null
          child_name?: string
          child_profile_id?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          parent_email?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      parent_links: {
        Row: {
          child_profile_id: string
          created_at: string | null
          id: string
          parent_user_id: string
        }
        ComputedFields: never
        Insert: {
          child_profile_id: string
          created_at?: string | null
          id?: string
          parent_user_id: string
        }
        Update: {
          child_profile_id?: string
          created_at?: string | null
          id?: string
          parent_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_links_child_profile_id_fkey"
            columns: ["child_profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      presentiel_course_assignments: {
        Row: {
          assigned_at: string
          assigned_by: string
          course_id: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by: string
          course_id: string
          id?: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string
          course_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "presentiel_course_assignments_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "presentiel_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      presentiel_course_progress: {
        Row: {
          completed_at: string | null
          course_id: string
          created_at: string
          dictation_completed: boolean
          id: string
          qcm_completed: boolean
          qcm_score: number | null
          translation_completed: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_id: string
          created_at?: string
          dictation_completed?: boolean
          id?: string
          qcm_completed?: boolean
          qcm_score?: number | null
          translation_completed?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string
          created_at?: string
          dictation_completed?: boolean
          id?: string
          qcm_completed?: boolean
          qcm_score?: number | null
          translation_completed?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "presentiel_course_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "presentiel_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      presentiel_courses: {
        Row: {
          audio_url: string | null
          comprehension_questions: NonNullable<Json>
          course_date: string
          created_at: string
          created_by: string
          dictation: Json | null
          dictation_sentence_audios: NonNullable<Json>
          dictation_text: string | null
          dictation_word_audios: NonNullable<Json>
          dictation_words: NonNullable<Json>
          fill_blanks: NonNullable<Json>
          id: string
          lesson_photos: NonNullable<Json>
          lesson_text: string | null
          level: Database["public"]["Enums"]["class_level"]
          ocr_text: string | null
          photo_url: string | null
          qcm: Json | null
          reorder_exercises: NonNullable<Json>
          title: string
          translation: Json | null
          updated_at: string
          vocabulary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          comprehension_questions?: NonNullable<Json>
          course_date?: string
          created_at?: string
          created_by: string
          dictation?: Json | null
          dictation_sentence_audios?: NonNullable<Json>
          dictation_text?: string | null
          dictation_word_audios?: NonNullable<Json>
          dictation_words?: NonNullable<Json>
          fill_blanks?: NonNullable<Json>
          id?: string
          lesson_photos?: NonNullable<Json>
          lesson_text?: string | null
          level?: Database["public"]["Enums"]["class_level"]
          ocr_text?: string | null
          photo_url?: string | null
          qcm?: Json | null
          reorder_exercises?: NonNullable<Json>
          title: string
          translation?: Json | null
          updated_at?: string
          vocabulary?: NonNullable<Json>
        }
        Update: {
          audio_url?: string | null
          comprehension_questions?: NonNullable<Json>
          course_date?: string
          created_at?: string
          created_by?: string
          dictation?: Json | null
          dictation_sentence_audios?: NonNullable<Json>
          dictation_text?: string | null
          dictation_word_audios?: NonNullable<Json>
          dictation_words?: NonNullable<Json>
          fill_blanks?: NonNullable<Json>
          id?: string
          lesson_photos?: NonNullable<Json>
          lesson_text?: string | null
          level?: Database["public"]["Enums"]["class_level"]
          ocr_text?: string | null
          photo_url?: string | null
          qcm?: Json | null
          reorder_exercises?: NonNullable<Json>
          title?: string
          translation?: Json | null
          updated_at?: string
          vocabulary?: NonNullable<Json>
        }
        Relationships: []
      }
      presentiel_reading_scores: {
        Row: {
          attempt_number: number
          correct_words: number
          course_id: string
          created_at: string
          id: string
          score_percent: number
          target_text: string
          total_words: number
          transcription: string | null
          user_id: string
          word_results: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          attempt_number?: number
          correct_words?: number
          course_id: string
          created_at?: string
          id?: string
          score_percent?: number
          target_text: string
          total_words?: number
          transcription?: string | null
          user_id: string
          word_results?: NonNullable<Json>
        }
        Update: {
          attempt_number?: number
          correct_words?: number
          course_id?: string
          created_at?: string
          id?: string
          score_percent?: number
          target_text?: string
          total_words?: number
          transcription?: string | null
          user_id?: string
          word_results?: NonNullable<Json>
        }
        Relationships: []
      }
      presentiel_submissions: {
        Row: {
          annotated_photo_urls: NonNullable<Json>
          audio_url: string | null
          course_id: string
          created_at: string
          feedback: string | null
          feedback_audio_url: string | null
          feedback_audio_urls: NonNullable<Json>
          id: string
          photo_url: string | null
          photo_urls: NonNullable<Json>
          reviewed_at: string | null
          reviewed_by: string | null
          seen_by_student: boolean
          status: Database["public"]["Enums"]["presentiel_submission_status"]
          step_type: Database["public"]["Enums"]["presentiel_step_type"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          annotated_photo_urls?: NonNullable<Json>
          audio_url?: string | null
          course_id: string
          created_at?: string
          feedback?: string | null
          feedback_audio_url?: string | null
          feedback_audio_urls?: NonNullable<Json>
          id?: string
          photo_url?: string | null
          photo_urls?: NonNullable<Json>
          reviewed_at?: string | null
          reviewed_by?: string | null
          seen_by_student?: boolean
          status?: Database["public"]["Enums"]["presentiel_submission_status"]
          step_type: Database["public"]["Enums"]["presentiel_step_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          annotated_photo_urls?: NonNullable<Json>
          audio_url?: string | null
          course_id?: string
          created_at?: string
          feedback?: string | null
          feedback_audio_url?: string | null
          feedback_audio_urls?: NonNullable<Json>
          id?: string
          photo_url?: string | null
          photo_urls?: NonNullable<Json>
          reviewed_at?: string | null
          reviewed_by?: string | null
          seen_by_student?: boolean
          status?: Database["public"]["Enums"]["presentiel_submission_status"]
          step_type?: Database["public"]["Enums"]["presentiel_step_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age: number | null
          avatar_url: string | null
          created_at: string
          first_name: string
          gender: string | null
          id: string
          is_test: boolean | null
          last_name: string
          level: Database["public"]["Enums"]["class_level"]
          type_eleve: Database["public"]["Enums"]["student_type"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          avatar_url?: string | null
          created_at?: string
          first_name?: string
          gender?: string | null
          id?: string
          is_test?: boolean | null
          last_name?: string
          level?: Database["public"]["Enums"]["class_level"]
          type_eleve?: Database["public"]["Enums"]["student_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          age?: number | null
          avatar_url?: string | null
          created_at?: string
          first_name?: string
          gender?: string | null
          id?: string
          is_test?: boolean | null
          last_name?: string
          level?: Database["public"]["Enums"]["class_level"]
          type_eleve?: Database["public"]["Enums"]["student_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      quran_recitations: {
        Row: {
          ai_feedback: Json | null
          audio_url: string | null
          ayah_end: number
          ayah_start: number
          created_at: string
          id: string
          score: number | null
          status: Database["public"]["Enums"]["recitation_status"]
          surah_number: number
          teacher_audio_url: string | null
          teacher_feedback: string | null
          teacher_reviewed: boolean
          transcription: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: Json | null
          audio_url?: string | null
          ayah_end?: number
          ayah_start?: number
          created_at?: string
          id?: string
          score?: number | null
          status?: Database["public"]["Enums"]["recitation_status"]
          surah_number: number
          teacher_audio_url?: string | null
          teacher_feedback?: string | null
          teacher_reviewed?: boolean
          transcription?: string | null
          user_id: string
        }
        Update: {
          ai_feedback?: Json | null
          audio_url?: string | null
          ayah_end?: number
          ayah_start?: number
          created_at?: string
          id?: string
          score?: number | null
          status?: Database["public"]["Enums"]["recitation_status"]
          surah_number?: number
          teacher_audio_url?: string | null
          teacher_feedback?: string | null
          teacher_reviewed?: boolean
          transcription?: string | null
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          plan: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          plan?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          plan?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      surah_memorization: {
        Row: {
          created_at: string
          id: string
          status: Database["public"]["Enums"]["memorization_status"]
          surah_number: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          status?: Database["public"]["Enums"]["memorization_status"]
          surah_number: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          status?: Database["public"]["Enums"]["memorization_status"]
          surah_number?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      teacher_audio_clips: {
        Row: {
          audio_key: string
          audio_url: string
          created_at: string
          id: string
          lesson_number: number
          level: Database["public"]["Enums"]["class_level"]
          recorded_by: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_key: string
          audio_url: string
          created_at?: string
          id?: string
          lesson_number: number
          level: Database["public"]["Enums"]["class_level"]
          recorded_by: string
          updated_at?: string
        }
        Update: {
          audio_key?: string
          audio_url?: string
          created_at?: string
          id?: string
          lesson_number?: number
          level?: Database["public"]["Enums"]["class_level"]
          recorded_by?: string
          updated_at?: string
        }
        Relationships: []
      }
      teacher_recordings: {
        Row: {
          audio_url: string
          created_at: string
          id: string
          surah_number: number
          teacher_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audio_url: string
          created_at?: string
          id?: string
          surah_number: number
          teacher_id: string
          updated_at?: string
        }
        Update: {
          audio_url?: string
          created_at?: string
          id?: string
          surah_number?: number
          teacher_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      tutor_homework: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          due_date: string | null
          feedback: string | null
          id: string
          score: number | null
          session_id: string | null
          status: string
          submission: Json | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          created_at?: string
          due_date?: string | null
          feedback?: string | null
          id?: string
          score?: number | null
          session_id?: string | null
          status?: string
          submission?: Json | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          due_date?: string | null
          feedback?: string | null
          id?: string
          score?: number | null
          session_id?: string | null
          status?: string
          submission?: Json | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutor_homework_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "tutor_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_progress: {
        Row: {
          average_score: number
          created_at: string
          id: string
          last_session_at: string | null
          lessons_completed: NonNullable<Json>
          level: string
          streak_days: number
          strong_letters: NonNullable<Json>
          total_sessions: number
          updated_at: string
          user_id: string
          weak_letters: NonNullable<Json>
          weekly_plan: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          average_score?: number
          created_at?: string
          id?: string
          last_session_at?: string | null
          lessons_completed?: NonNullable<Json>
          level?: string
          streak_days?: number
          strong_letters?: NonNullable<Json>
          total_sessions?: number
          updated_at?: string
          user_id: string
          weak_letters?: NonNullable<Json>
          weekly_plan?: NonNullable<Json>
        }
        Update: {
          average_score?: number
          created_at?: string
          id?: string
          last_session_at?: string | null
          lessons_completed?: NonNullable<Json>
          level?: string
          streak_days?: number
          strong_letters?: NonNullable<Json>
          total_sessions?: number
          updated_at?: string
          user_id?: string
          weak_letters?: NonNullable<Json>
          weekly_plan?: NonNullable<Json>
        }
        Relationships: []
      }
      tutor_reports: {
        Row: {
          average_score: number
          created_at: string
          id: string
          progress_summary: string | null
          recommendations: NonNullable<Json>
          sent_by_email: boolean
          sessions_count: number
          user_id: string
          week_end: string
          week_start: string
        }
        ComputedFields: never
        Insert: {
          average_score?: number
          created_at?: string
          id?: string
          progress_summary?: string | null
          recommendations?: NonNullable<Json>
          sent_by_email?: boolean
          sessions_count?: number
          user_id: string
          week_end: string
          week_start: string
        }
        Update: {
          average_score?: number
          created_at?: string
          id?: string
          progress_summary?: string | null
          recommendations?: NonNullable<Json>
          sent_by_email?: boolean
          sessions_count?: number
          user_id?: string
          week_end?: string
          week_start?: string
        }
        Relationships: []
      }
      tutor_sessions: {
        Row: {
          created_at: string
          ended_at: string | null
          id: string
          messages: NonNullable<Json>
          score: number | null
          started_at: string
          strong_points: NonNullable<Json>
          summary: string | null
          user_id: string
          weak_points: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ended_at?: string | null
          id?: string
          messages?: NonNullable<Json>
          score?: number | null
          started_at?: string
          strong_points?: NonNullable<Json>
          summary?: string | null
          user_id: string
          weak_points?: NonNullable<Json>
        }
        Update: {
          created_at?: string
          ended_at?: string | null
          id?: string
          messages?: NonNullable<Json>
          score?: number | null
          started_at?: string
          strong_points?: NonNullable<Json>
          summary?: string | null
          user_id?: string
          weak_points?: NonNullable<Json>
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      vocal_profiles: {
        Row: {
          created_at: string
          elevenlabs_voice_id: string | null
          id: string
          reference_audio_url: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          elevenlabs_voice_id?: string | null
          id?: string
          reference_audio_url: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          elevenlabs_voice_id?: string | null
          id?: string
          reference_audio_url?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_parent_invite: { Args: { _token: string }; Returns: boolean }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_parent_invite: {
        Args: { _token: string }
        Returns: {
          child_name: string
          expires_at: string
          parent_email: string
          token: string
          used_at: string
        }[]
      }
      get_public_stats: { Args: Record<PropertyKey, never>; Returns: Json }
      get_user_id_by_email: { Args: { email: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin_or_teacher: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "teacher" | "student"
      class_level: "niveau_1" | "niveau_2"
      memorization_status: "en_cours" | "mémorisée" | "à_réviser"
      presentiel_step_type: "ecriture" | "dictee" | "lecture"
      presentiel_submission_status: "en_attente" | "validee" | "a_corriger"
      recitation_status: "en_attente" | "corrigée" | "a_refaire"
      student_type: "en_ligne" | "presentiel" | "en_attente"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "teacher", "student"],
      class_level: ["niveau_1", "niveau_2"],
      memorization_status: ["en_cours", "mémorisée", "à_réviser"],
      presentiel_step_type: ["ecriture", "dictee", "lecture"],
      presentiel_submission_status: ["en_attente", "validee", "a_corriger"],
      recitation_status: ["en_attente", "corrigée", "a_refaire"],
      student_type: ["en_ligne", "presentiel", "en_attente"],
    },
  },
} as const
