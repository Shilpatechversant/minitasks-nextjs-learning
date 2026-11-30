import { getProducts } from "./data";
import ProductFilter from "./ProductFilter";

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductFilter products={products} />;
}
