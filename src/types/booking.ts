export type ProductType = "service" | "rental";

export type ProductCategory = {
  id: string;
  code: string;
  label: string;
  sort_index: number;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  type: ProductType;
  category: ProductCategory;
  description: string | null;
  options: string[] | null;
  image_url: string | null;
  active: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
