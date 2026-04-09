// tidak ada html , tanpa default

import { redirect } from "react-router-dom";


export function auth() {
//ambil token dari local storage
const token = localStorage.getItem("access_token");
    //kalau gada, arahkan kembali ke login
    if (!token) {
        //
        return redirect("/login");

    }
    //kalau
    return null;

}