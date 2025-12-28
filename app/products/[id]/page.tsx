import { getProduct } from "@/utils/getProducts";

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

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const product: Product = await getProduct(id);
  return <div>This is product {product.title}</div>;
};

export default page;
