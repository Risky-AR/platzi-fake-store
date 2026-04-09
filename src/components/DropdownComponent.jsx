import { Dropdown, DropdownItem } from "flowbite-react";

export default function DropdownComponent({sortProducts}) {
  return (
    <Dropdown label="Urutan Data" color="alternative" dismissOnClick={false}> {/* Hapus color atau gunakan warna valid, dan ubah dismissOnClick agar dropdown tertutup setelah klik */}
     
      <DropdownItem onClick={() => sortProducts("Harga Termurah")}>Harga Termurah</DropdownItem>
      <DropdownItem onClick={() => sortProducts("Harga Termahal")}>Harga Termahal</DropdownItem>
      <DropdownItem onClick={() => sortProducts("Alpabet A-Z")} >Alpabet A-Z</DropdownItem>
      <DropdownItem onClick={() => sortProducts("Alpabet Z-A")}>Alpabet Z-A</DropdownItem>
    </Dropdown>
  );
}