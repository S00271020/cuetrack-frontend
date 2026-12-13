export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  name: string;
}

export interface PublicUser {
  _id: string;
  name: string;
  email: string;
}
