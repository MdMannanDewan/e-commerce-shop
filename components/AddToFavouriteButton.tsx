"use client";

import { Button } from "./ui/button";
import {
  addToFavourite,
  removeFromFavourite,
} from "@/redux/features/favourites/favouritesSlice";
import { useAppDispatch, useAppSelector } from "@/redux/store/hooks";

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

const AddToFavouriteButton = ({ product }: { product: Product }) => {
  const favourites: Product[] = useAppSelector((state) => state.favourites);

  const isFavourite = favourites.some((p) => p.id == product.id);

  const dispatch = useAppDispatch();

  const handleAddToFavourite = (product: Product) => {
    dispatch(addToFavourite(product));
  };

  const handleRemoveFromFavourite = (product: Product) => {
    dispatch(removeFromFavourite(product));
  };

  const handleFavourite = () => {
    if (!isFavourite) handleAddToFavourite(product);
    else handleRemoveFromFavourite(product);
  };

  return (
    <div>
      <Button onClick={handleFavourite}>
        {isFavourite ? "Remove Favourite" : "Add To Favourite"}
      </Button>
    </div>
  );
};

export default AddToFavouriteButton;
