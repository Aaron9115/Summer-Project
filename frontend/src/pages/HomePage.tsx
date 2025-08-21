import { useEffect, useState } from "react";
import axios from "axios";

function HomePage()
{
    const[users, setUsers] = useState([]);
    useEffect(() => {
        async function fetchData(){
            axios
            .get("https://localhost:3000/users/list")
            .then((response) => {
                const userList = response?.data?.users;
                setUsers(userList || []);
            })
            .catch((error) => {});
            alert("Error Fetching Users");
        }
        fetchData();
    }, []);


    return(
        <div>
            <h1>Hii There!!</h1>
        </div>

    );
}
export default HomePage;