import WrapperComponent from "../components/WrapperComponent";
import SearchComponent from "../components/SearchComponent";
import DropdownComponent from "../components/DropdownComponent";
import PaginationComponent from "../components/PaginationComponent";
import { useEffect, useState } from "react";
import { Dropdown, Spinner } from "flowbite-react";


export default function Products() {
    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const onPageChange = (page) => {
        setCurrentPage(page);
        // panggil ulang data setiap angka pagination berubah
        getDataProducts("https://api.escuelajs.co/api/v1/products/?limit=8" + "&offset=" + currentPage);
    };


    function processSearch(event) {
        setSearch(event.target.value);
        getDataProducts("https://api.escuelajs.co/api/v1/products/?title=" + search + "&limit=8" + "&offset=" + currentPage);
    }

    function sortProducts(type) {
    // copy data product sebelumnya simpan di newProducts
    const newProducts = [...products];
    if (type == "Harga Termurah") {
      // update nilai newProducts menjadi hasil sort
      // nilai price dari a - b dari terkecil ke terbesar
      newProducts.sort((a,b) => a.price - b.price);
    } else if(type == "Harga Termahal") {
      newProducts.sort((a,b) => b.price - a.price);
    } else if(type == "Alfabet A-Z") {
      // mengurutkan tipe data string : localeCompare
      newProducts.sort((a,b) => a.title.localeCompare(b.title));
    } else if(type == "Alfabet Z-A") {
      newProducts.sort((a,b) => b.title.localeCompare(a.title));
    }
    // update state products sesuai hasil sort di newProducts
    setProducts(newProducts);
  }

    async function getDataProducts(url = "https://api.escuelajs.co/api/v1/products/?limit=8" + "&offset=" + currentPage) {

        try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();

        setProducts(result);
        setLoading(false);
        console.log(result);
        } catch (error) {
        console.error(error.message);
        }
    }

    useEffect(() => {
        getDataProducts();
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
                <div className="">
                    <WrapperComponent data={products} type={"product"} >
                        <div>
                            <h1 className="my-10 text-3xl font-bold">Daftar Produk Populer</h1> 
                            <div className="flex justify-between mb-10 gap-2">
                                <SearchComponent processSearch={processSearch} />
                                <DropdownComponent sortProducts={sortProducts} />
                            </div>
                        </div>
                    </WrapperComponent>
                    <div className="block mx-auto my-15">
                        <PaginationComponent onPageChange={onPageChange} currentPage={currentPage}  />
                    </div>
                </div>
            )
            }
        </>
        
    )
}