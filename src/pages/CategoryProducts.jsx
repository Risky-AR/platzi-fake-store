import { useParams } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { Dropdown, Spinner } from "flowbite-react";
import WrapperComponent from "../components/WrapperComponent";
import SearchComponent from "../components/SearchComponent";
import DropdownComponent from "../components/DropdownComponent";
import PaginationComponent from "../components/PaginationComponent";

export default function CategoryProducts() {
  // mengambil angka di url
  const { categoryId } = useParams();
  const [category, setCategory] = useState({});
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const onPageChange = (page) => {
    setCurrentPage(page);
    // panggil ulang data setiap angka pagination berubah
    getCategoryProducts("https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=8" + "&offset=" + currentPage);
  };

  function processSearch(event) {
    // ambil data value dari input, simpan di state search
    setSearch(event.target.value);
    // ambil ulang data yg awalnya categoryId aja, pas search ditambah title untuk cari title
    getCategoryProducts("https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&title=" + search);
  }

  async function getCategory() {
    const url = "https://api.escuelajs.co/api/v1/categories/" + categoryId;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
      }

      const result = await response.json();
      setCategory(result);
      setLoading(false);
      console.log(result);
    } catch (error) {
      console.error(error.message);
    }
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

  async function getCategoryProducts(url = "https://api.escuelajs.co/api/v1/products/?categoryId=" + categoryId + "&limit=8" + "&offset=" + currentPage) {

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
    getCategory();
    getCategoryProducts();
  }, []);
  return (
    <>
      {loading == true ? (
        <div className="flex justify-center mt-30">
          <Spinner aria-label="loading" />
          <p className="font-bold ms-2">Sedang membuat data...</p>
        </div>
      ) : (
        <>
          <h1 className="font-bold text-2xl p-10">
            Produk Kategori {category.name}
          </h1>
          <div className="flex justify-between px-10 mb-10 gap-2">
            <SearchComponent processSearch={processSearch} />
            <DropdownComponent sortProducts={sortProducts} />
          </div>
          <WrapperComponent data={products} type={"products"} />
          <div className="block mx-auto my-15">
            <PaginationComponent onPageChange={onPageChange} currentPage={currentPage}  />
          </div>
        </>
      )}
    </>
  );
}