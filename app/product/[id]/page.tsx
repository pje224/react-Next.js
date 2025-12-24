import { products } from "@/app/data/product";
import { Product } from "@/app/types/products";
import Image from "next/image";

export default async function PorductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item: Product) => item.id === Number(id));
  if (!product) return <div>상품이 없습니다.</div>;
  return (
    <div className="flex gap-5 items-center">
      <Image src={product.image} alt={product.name} width={300} height={300} />{" "}
      <div>
        <h1 className="font-bold text-[30px]">{product.name}</h1>
        <p className=" text-[18px]">가격 : {product.price}원</p>
        <p className=" text-[16px] mt-3">{product.description}</p>
      </div>
    </div>
  );
}
