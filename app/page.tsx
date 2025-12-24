"use client";

import Button from "./component/Button";

export default function Home() {
  return (
    <div className="flex flex-col p-10 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="font-bold text-[30px]">홈페이지</h1>
      <div className="flex gap-5 items-center">
        <Button text="확인" onClick={() => alert("확인 되었습니다.")} />
        <Button text="취소" variant="danger" onClick={() => alert("취소 되었습니다.")} />
        <Button text="비활성화" disabled />
      </div>
    </div>
  );
}
