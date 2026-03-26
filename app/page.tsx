'use client'
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  // console.log(router);
  const handleNavigate = ()=>{
    router.push('/product');
  }
  return (
    <div className="flex min-h-screen justify-center text-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <h1 className="mt-3 font-bold text-2xl">Home Page</h1>
        <div className="mt-5 flex flex-col gap-2">
          <Link href={'product'} className="hover:underline">
            View Product
          </Link>
          <Link href={'/account'} className="hover:underline">
            View Account
          </Link>
          <h2 className="font-bold text-center text-2xl">Alternate way of navigating using useRouter</h2>
          {/* alternate way of navigating */}
          <button className="bg-gray-500 rounded-2xl cursor-pointer" onClick={handleNavigate}>Navigate using useRouter to product</button>
        </div>
      </main>
    </div>
  );
}
