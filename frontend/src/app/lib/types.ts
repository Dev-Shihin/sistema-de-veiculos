export interface User {
  id: number;
  username: string;
  email: string;
  created_at: string;
}

export interface Vehicle {
  id: number;
  marca: string;
  modelo: string;
  ano: number;
  preco: number;
  is_reserved: boolean;
  photo_url: string | null;
  created_at: string;
}

export interface AuthResponse {
  message: string;
  user: User;
}