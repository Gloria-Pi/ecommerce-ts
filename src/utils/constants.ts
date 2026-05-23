export type ProductType = {
  id: number;
  title: string;
  price: number;
  rating: { rate: number; count: number };
  description: string;
  category: string;
  image: string;
};
