
const getUsers=async()=>{
    const res=await fetch("https://jsonplaceholder.typicode.com/users",{cache:'no-store'});
    return res.json();
}

async function Dashboard(){
    const users=await getUsers();
    return(
        <>
            <h1>Dashboard</h1>
            {
                users.map((user)=>(
                    <p key={user.id}>{user.name}</p>
                ))
            }
        </>
    )
}
export default Dashboard;