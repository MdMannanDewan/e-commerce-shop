import { createSlice } from "@reduxjs/toolkit";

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

const initialState: Product[] = [];

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    addToFavourite: (state, action) => {
      state.push(action.payload);
    },
    removeFromFavourite: (state, action) => {
      return state.filter((p) => p.id != action.payload.id);
    },
  },
});

export default favouritesSlice.reducer;
export const { addToFavourite, removeFromFavourite } = favouritesSlice.actions;
