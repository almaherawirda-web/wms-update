export interface ApiResponse {
  data: {
    uuid: string;
    username: string;
    timezone: string;
    verified_at: string;
    is_active: boolean;
    last_login: string;
    roles: string[];
    permissions: string[];
  };
  authorization: {
    token: string;
    token_type: string;
  };
}

export interface LoginCredentials {
  username: string;
  full_name?: string | undefined;
  email?: string | undefined;
  api_token: string;
}

export interface LoginDetailInformation {
  full_name?: string;
  email?: string;
  phone?: string;
  address?: string;
  role?: string;
  office?: string;
}

export interface SystemPreferences {
  app_name: string;
  app_description: string;
  app_logo: string;
  app_favicon: string;
}
