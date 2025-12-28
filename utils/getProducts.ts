import axios from "axios";

export default async function getProducts() {
  const res = await axios.get("https://dummyjson.com/products");
  return res.data.products;
}

const getProduct = async (id: string | number) => {
  const res = await axios.get(`https://dummyjson.com/products/${id}`);
  return res.data;
};

export { getProduct };
