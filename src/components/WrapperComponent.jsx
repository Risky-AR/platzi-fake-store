import CardComponent from "./CardComponent";
import CardCommerseComponent from "./CardCommerseComponent";
import ModalCartComp from "./ModalCartComp";
import { useState } from "react";
export default function WrapperComponent({ data, type, children }) {
  const [openModal, setOpenModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});
  function onCloseModal() {
    setOpenModal(false);
  }
  function handleAddToCart(item) {
    setOpenModal(true);
    setSelectedItem(item);
  }

  return (
    <div className="w-4xl block mx-auto">
      {children}
      <div className="grid grid-cols-4 my-15 gap-4">
        {
          /*
                    props data : menyimpan data yang mau dimunculin dicard
                    type : jenis card yang mau dipake, cardcamp atau cardcommerse
                    children : tambahan bagian judul kalau perlu
                */
          data.map((item, index) =>
            type == "categoryProduct" ? (
              <CardComponent categoryProduct={item} key={index} />
            ) : (
              <CardCommerseComponent
                product={item}
                key={index}
                handleAddToCart={handleAddToCart}
              />
            ),
          )
        }
      </div>
      <ModalCartComp
        openModal={openModal}
        onCloseModal={onCloseModal}
        item={selectedItem}
      />
    </div>
  );
}
