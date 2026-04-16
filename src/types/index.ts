export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Products =   {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrls: string[];
  categoryId: string;
};

export enum Role {
  ADMIN = "admin",
  USER = "user",
};

export type User = {
  id: string;
  fullName: string;
  age: number;
  email: string;
  password: string;
  role: Role;
};

export type CartItem = Products &  {
  quantity: number;
};

export enum OrderStatus {
  NEW = "yangi",
  PROGRESS = "yetkazilmoqda",
  FINISHED = "yetkazildi",
  CANCELED = "bekor qilindi",
};

export type Order = {
  id: string;
  fullname: string;
  phone: string;
  address: string;
  orderItem: CartItem[];
  status: OrderStatus;
  createdAt: Date;
  userId: string;
};