// src/app/core/models/user.model.ts
export interface User {
  id: number;
  username: string;
  email: string;
  verified: boolean;
  enabled: boolean;
  pictureUrl?: string;
  roles: string[];
}

export interface ApiMessage {
  message: string;
}
