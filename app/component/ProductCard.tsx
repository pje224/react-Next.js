import Image from "next/image";
import { Product } from "../types/products";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`}>
      <div>
        <Image src={product.image} alt={product.name} width={300} height={300} />
        <h1>상품명 : {product.name}</h1>
        <p>가격 : {product.price.toLocaleString()}원 </p>
      </div>
    </Link>
  );
}
