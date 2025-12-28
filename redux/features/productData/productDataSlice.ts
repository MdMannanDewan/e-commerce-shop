import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface ProductData {
  id: string | number;
  title: string;
  price: number | string;
  description: string;
  stock: number | string;
  rating: number | string;
}

interface Product {
  id: number | string;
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

interface AddProduct {
  data: ProductData;
  products: Product[];
  isLoading: boolean;
  error: string | undefined | null;
}

const initialState: AddProduct = {
  data: {
    id: "",
    title: "",
    price: "",
    description: "",
    stock: "",
    rating: "",
  },
  products: [],
  isLoading: false,
  error: null,
};

export const addProduct = createAsyncThunk(
  "productData/addProduct",
  async (productData) => {
    const response = await axios.post(
      "https://dummyjson.com/products/add",
      productData
    );
    return response.data;
  }
);

const productDataSlice = createSlice({
  name: "productData",
  initialState,
  reducers: {
    addToProduct: (state, action) => {
      state.products.push(action.payload);
    },
  },
  extraReducers: (buidler) => {
    buidler
      .addCase(addProduct.pending, (state) => {
        state.error = null;
        state.isLoading = true;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products.push(action.payload);
        state.data = {
          id: "",
          title: "",
          price: "",
          description: "",
          stock: "",
          rating: "",
        };
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.error = action.error.message;
        state.data = {
          id: crypto.randomUUID(),
          title: "",
          price: "",
          description: "",
          stock: "",
          rating: "",
        };
      });
  },
});

export default productDataSlice.reducer;
export const { addToProduct } = productDataSlice.actions;
