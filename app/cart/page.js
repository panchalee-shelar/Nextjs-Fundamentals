'use client'
import { usePathname, useSearchParams } from "next/navigation"

export default function Cart(){
    const pathname = usePathname();
    // console.log(pathname);

    const searchparams = useSearchParams();
    // console.log(searchparams);
    return(
        <>
            <h1 className="text-center p-2">Cart Page</h1>
        </>
    )
}