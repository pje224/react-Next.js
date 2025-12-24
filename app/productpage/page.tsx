import ProductCard from "../component/ProductCard";
import { products } from "../data/product";

export default function ProductPage() {
  return (
    <div className="p-10">
      <h1 className="font-bold text-[30px]">상품 페이지</h1>
      <div className="flex gap-4 justify-center">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
