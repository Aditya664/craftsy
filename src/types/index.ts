export interface DesignLayer {
  id: string;
  type: 'image' | 'text';
  content: string;
  position: { x: number; y: number };
  scale: number;
  rotation: number;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
}

export interface TShirtDesign {
  id: string;
  shirtColor: string;
  layers: DesignLayer[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CartItem {
  id: string;
  designId: string;
  previewImage: string;
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';
  quantity: number;
  price: number;
  shirtColor: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: Date;
  stripeSessionId?: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
}
