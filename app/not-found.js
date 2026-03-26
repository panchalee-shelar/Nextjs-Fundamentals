import Link from "next/link";

const NoFouund = ()=>{
    return(
        <>
            <h2 className="text-6xl">This page does not exist</h2>
            <Link href="/">Go back to home</Link>
        </>
    )
}
export default NoFouund;