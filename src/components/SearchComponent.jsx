import { Label, TextInput } from "flowbite-react";
import { IoIosSearch } from "react-icons/io";

// Ganti nama fungsi dari SeacrhComponent menjadi SearchComponent
export default function SearchComponent({processSearch}) {
    return (
      <div className="w-5xl">
        {/* Perbaiki typo: onekeyUp menjadi onKeyUp */}
        <TextInput 
            id="searchInput" // Ganti id agar lebih representatif
            type="text"       // Ganti type menjadi text untuk pencarian
            icon={IoIosSearch} 
            placeholder="cari nama produk" 
            required 
            onKeyUp={(event) => processSearch(event)}
        />
      </div>
    )
}