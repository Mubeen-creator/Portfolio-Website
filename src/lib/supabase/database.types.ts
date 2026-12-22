export type Database = {
  public: {
    Tables: {
      admin_profiles: {
        Row: {
          user_id: string;
          role: "admin";
          active: boolean;
          display_name: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: never;
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      analytics_ingest: {
        Args: { input: Record<string, unknown> };
        Returns: boolean;
      };
      studio_analytics: {
        Args: { input: Record<string, unknown> };
        Returns: unknown;
      };
      inquiry_gateway: {
        Args: { input: Record<string, unknown> };
        Returns: unknown;
      };
      studio_inquiries: {
        Args: { input: Record<string, unknown> };
        Returns: unknown;
      };
      studio_media: {
        Args: { input: Record<string, unknown> };
        Returns: unknown;
      };
      studio_project_gallery_save: {
        Args: { input: Record<string, unknown> };
        Returns: string;
      };
      website_file: { Args: { token: string }; Returns: unknown };
      website_page: {
        Args: { page: string; project_slug: string | null };
        Returns: unknown;
      };
      studio_content_read: {
        Args: { options: { section: string } };
        Returns: unknown;
      };
      studio_content_write: {
        Args: { input: Record<string, unknown> };
        Returns: boolean;
      };
      studio_portfolio_read: {
        Args: { options: Record<string, unknown> };
        Returns: unknown;
      };
      studio_project_write: {
        Args: { input: Record<string, unknown> };
        Returns: string;
      };
      studio_category_write: {
        Args: { input: Record<string, unknown> };
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
