import { CardProfileComponent } from "../components/CardProfileComponent";
import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";
import { Form } from "react-router-dom";

export default function Profile() {
    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(true);
        
    async function getDataUser() {
        const url = "https://api.escuelajs.co/api/v1/users/2";
        try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();

        setUser(result);
        setLoading(false);
        console.log(result);
        } catch (error) {
        console.error(error.message);
        }
    }
    useEffect(() => {
        getDataUser();
        }, []);
    return (
        <>
            {
                loading == true ? (
                    <div className="flex justify-center mt-30">
                    <Spinner aria-label="loading" />
                    <p className="font-bold ms-2">Sedang membuat data...</p>
                    </div>
                ) : (
                    <div className="flex gap-3.5">  
                        <div className="w-1/3 ms-auto me-auto mt-5" >
                            <CardProfileComponent item={user} />
                        </div>
                    </div>
                )
            }
           
        </>
    )
}