
import { LoginResponse, ApiResponse, PlayerData } from '../types';

const MASTER_ACCESS_KEY = "D79802A2AA";
const TARGET_URL = "https://kauecpmbot.squareweb.app/api";
const PROXY_URL = "https://corsproxy.io/?";

export class InjecoesDeKing {
  private authToken: string | null = null;

  setAuthToken(token: string) {
    this.authToken = token;
  }

  private async postRequest<T>(endpoint: string, payload: Record<string, string>): Promise<T> {
    const targetWithParams = `${TARGET_URL}/${endpoint}?key=${encodeURIComponent(MASTER_ACCESS_KEY)}`;
    const finalUrl = `${PROXY_URL}${encodeURIComponent(targetWithParams)}`;

    const body = new URLSearchParams();
    for (const [key, value] of Object.entries(payload)) {
      body.append(key, value);
    }

    try {
      console.log(`[API Request] Calling: ${endpoint}`);
      const response = await fetch(finalUrl, {
        method: "POST",
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: body.toString()
      });

      const data = await response.json();
      console.log(`[API Response] ${endpoint}:`, data);
      
      if (response.ok) {
        return data as T;
      }
      
      throw new Error(data?.message || `Erro HTTP: ${response.status}`);
    } catch (error: any) {
      console.error(`[API Error] ${endpoint}:`, error.message);
      throw error;
    }
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    return this.postRequest<LoginResponse>("account_login", {
      "account_email": email,
      "account_password": password
    });
  }

  async getPlayerData(): Promise<ApiResponse<PlayerData>> {
    if (!this.authToken) throw new Error("Não autenticado.");
    return this.postRequest<ApiResponse<PlayerData>>("get_data", {
      "account_auth": this.authToken
    });
  }

  async injectService(service: 'money' | 'coin' | 'cars' | 'unlock_all' | 'rank'): Promise<ApiResponse<any>> {
    if (!this.authToken) throw new Error("Não autenticado.");
    
    const endpointMap = {
      money: "set_money",
      coin: "set_coins",
      cars: "unlock_paid_cars",
      unlock_all: "unlock_all", 
      rank: "set_rank"
    };

    return this.postRequest<ApiResponse<any>>(endpointMap[service], {
      "account_auth": this.authToken
    });
  }
}
