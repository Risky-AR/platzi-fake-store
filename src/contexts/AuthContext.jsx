import { createContext } from "react";
import { useState } from "react"
//membuat context, nama sama dengan nama file

export const AuthContext = createContext();

//membuat proses global data/func, nama file diganti context = provider
export default function AuthProvider ({children}) {
    const [isLogin, setIsLogin] = useState(localStorage.getItem('access_token'));
    
    //update nilai isLogin, pas awalnya blm ada token, trs jd ada token, panggil ulang localStorage pas udah ada tokennya
    function updateToken () {
        setIsLogin(localStorage.getItem("access_token"));
    }


        function logout() {
            //menghapus lokal storage token
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            //nilai is login di null kan, agar di navbar ilang buttonnya
            setIsLogin(null);

        }

    return (
        //mengeluarkan data dan func yg akan diakses oleh file lain
        <AuthContext.Provider value ={{isLogin,updateToken, logout}}>
        {children}
        </AuthContext.Provider>
    )

}