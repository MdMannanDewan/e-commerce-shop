import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "./ui/button";
import Link from "next/link";
import AddToFavouriteButton from "./AddToFavouriteButton";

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

const ProductCard = ({ product }: { product: Product }) => {
  const { title, price, rating, category, images, id } = product;
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p>Price: {price}</p>
        <CardAction>Rating: {rating}</CardAction>
      </CardHeader>
      <CardContent>
        <img src={images[0]} alt="" />
        <p>category: {category}</p>
      </CardContent>

      <div className="flex justify-around">
        <AddToFavouriteButton product={product} />
        <Link href={`/products/${id}`}>
          <Button>See Details</Button>
        </Link>
      </div>
    </Card>
  );
};

export default ProductCard;
