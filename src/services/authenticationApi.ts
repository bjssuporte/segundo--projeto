export interface LoginResponse {
  token: string;
  user?: {
    id: number | string;
    name: string;
    email?: string;
  };
}

// Substitua pela URL real do seu backend
const API_URL = import.meta.env.VITE_API_URL || 'https://sua-api.com/api';

export const authenticationApi = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    // O fetch não dispara erro em status 401/400/500, então verificamos manualmente
    // para que o bloco "catch" do seu Login.tsx seja acionado e mostre o IonToast
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Usuário ou senha inválidos.');
    }

    const data: LoginResponse = await response.json();

    // Salva o token localmente caso sua API retorne um
    if (data.token) {
      localStorage.setItem('auth_token', data.token);
    }

    return data;
  },

  logout: (): void => {
    localStorage.removeItem('auth_token');
  },

  getToken: (): string | null => {
    return localStorage.getItem('auth_token');
  },
};