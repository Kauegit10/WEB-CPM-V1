
export interface PlayerData {
  Name: string;
  localID: string;
  money: number;
  coin: number;
  [key: string]: any;
}

export interface SiteUser { 
  email: string; 
  password: string; 
  name: string; 
  isAdmin?: boolean; 
  dateJoined: string; 
}

export interface Product { 
  id: string; 
  name: string; 
  description: string; 
  price: number; 
  category: string; 
  image: string; 
  accountEmail?: string; 
  accountPassword?: string;
}

export interface GiftCode {
  code: string;
  accountEmail: string;
  accountPassword: string;
  createdAt: string;
}

export interface LoginResponse {
  ok: boolean;
  auth?: string;
  error?: number;
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: number;
}

export type AppView = 'dashboard' | 'shop' | 'inventory' | 'cpm-tool' | 'redeem' | 'admin-products' | 'admin-codes' | 'ai-helper';
