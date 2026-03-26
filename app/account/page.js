import { redirect } from "next/navigation";
const Accountpage = ()=>{
    const userProfile = null;
    // assume account detail is empty or null then we will redirect to profile page to fill the details
    if(userProfile === null) redirect('/profile');
    return(
        <>
            <h1 className="text-center p-2">Account Page</h1>
        </>
    )
}
export default Accountpage;