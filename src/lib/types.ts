export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export interface CartLine {
  item: MenuItem;
  quantity: number;
}
