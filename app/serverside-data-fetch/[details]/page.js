import Image from "next/image";
async function FetchUserDetails(currentUserId){ 
    try {
        const responce = await fetch (`https://dummyjson.com/users/${currentUserId}`);
        const data = await responce.json();
        return data;
    } catch (error) {
        throw new Error(error)
    }
}

export default async function UsersDaitals({params}){
    // here params is promise because we are using dynamic route and fetching data in server component, so we need to wait for the params to resolve before we can use it.
    const resolvedParams = await params;
    // console.log(resolvedParams)
    const userDetails = await FetchUserDetails(resolvedParams.details);
    // console.log(userDetails)
    const {firstName, lastName, email, phone, image, age,address} = userDetails;
    return(
        <>
            <h1 className="text-center p-2 text-2xl">User details page</h1>
            <div className="border p-2 rounded-2xl w-1/3 mx-auto">
                {image && <Image src={image} alt={`${firstName} ${lastName}`} width={70} height={70} className="rounded-full" />}
                <h3>{firstName} {lastName}</h3>
                <p>Age: {age}</p>
                <p>Email: {email}</p>
                <p>Phone: {phone}</p>
                <p>Address: {address.address}, {address.city}, {address.state}, {address.postalCode}</p>
            </div>
        </>
    )
}