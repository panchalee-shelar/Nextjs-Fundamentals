import Link from "next/link";

async function ListOfUsers(){
    try {
        const responce = await fetch('https://dummyjson.com/users');
        const data = await responce.json();
        return data.users;
    } catch (error) {
        throw new Error(error)
    }
}


const ServersideDataFetch = async ()=>{
    const users = await ListOfUsers();
    // console.log(users)
    return(
        <>
            <h1 className="text-center p-2 text-2xl">Server side data fetching</h1>
            <ul className="text-center">
                {
                    users && users.length > 0 ? users.map((user) => {
                        return(
                            <li key={user.id}><Link href={`/serverside-data-fetch/${user.id}`}>{user.firstName} {user.lastName}</Link></li>
                        )
                    }) : null
                }
            </ul>
        </>
    )
}
export default ServersideDataFetch;