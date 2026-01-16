export interface User {
  id?: number;
  email?: string | null;
  nickname: string | null;
  avatar_url: string | null;
  created_at?: string;
  phone?: string | null;
  password?: string;
  credits?: number;
  temporary_credits?: number;
  temporary_credits_date?: string | null;
  has_order?: boolean
}

export interface UserCredits {
  one_time_credits: number;
  monthly_credits: number;
  total_credits: number;
  used_credits: number;
  left_credits: number;
}
