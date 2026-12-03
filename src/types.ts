export interface Profile {
  id: string;
  username: string;
  display_name?: string;
  avatar_url?: string;
  bio?: string;
  is_private: boolean;
  created_at: string;
}

export interface Outfit {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  created_at: string;
}
