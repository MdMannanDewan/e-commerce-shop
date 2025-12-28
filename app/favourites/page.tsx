"use client";

import ProductCard from "@/components/ProductCard";
import { useAppSelector } from "@/redux/store/hooks";

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: { width: number; height: number; depth: number };
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
  }[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrcode: string;
  };
  images: string[];
  thumbnail: string;
}

const Page = () => {
  const favourites: Product[] = useAppSelector((state) => state.favourites);
  console.log(favourites);

  return (
    <div>
      <div className="grid grid-cols-3 gap-8">
        {favourites.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Page;
