export interface Products {
  id: number;
  title: string;
  price: number;
  category: string;
  discountPercentage?: number;
  images: string[];
}

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Reviews {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface FullDetails extends Products {
  rating: number;
  description: string;
  stock: number;
  tags: string;
  brand: string;
  weight: number;
  dimensions: Dimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: []
}
