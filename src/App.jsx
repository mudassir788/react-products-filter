import axios from "axios";
import Catagory from "./Catagory";
import { useEffect, useState } from "react";

export default function App() {
  const [finalCatagory, setFinalCatagory] = useState([]);
  const [FinalProduct, setFinalProduct] = useState([]);
  const [cat, setcat] = useState("");
  const getcatagory = () => {
    axios
      .get("https://dummyjson.com/products/categories")
      .then((result) => result.data)
      .then((finalData) => {
        setFinalCatagory(finalData);
      });
  };
  const getProduct = () => {
    axios
      .get("https://dummyjson.com/products")
      .then((proRes) => proRes.data)
      .then((finalPro) => {
        setFinalProduct(finalPro.products);
      });
  };

  useEffect(() => {
    getcatagory();
    getProduct();
  }, []);

  let pitem = FinalProduct.map((finalPro, index) => {
    return <Products finalPro={finalPro} key={index} />;
  });

  useEffect(() => {
    if (cat !== "") {
      axios
        .get(`https://dummyjson.com/products/category/${cat}`)
        .then((proRes) => proRes.data)
        .then((finalPro) => {
          setFinalProduct(finalPro.products);
        });
    }
  }, [cat]);

  return (
    <>
      <div className="py-[40px] ">
        <div className="max-w-[1320px] mx-auto">
          <h1 className="text-center font-bold text-[40px] mb-[30px]">
            Our products
          </h1>
          <div className="flex gap-5">
            <div className="w-[30%] min-w-[200px]">
              <Catagory finalCatagory={finalCatagory} setcat={setcat} />
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {FinalProduct.length >= 1 ? pitem : "no products found"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Products({ finalPro }) {
  return (
    <div className="shadow-lg text-center ">
      <img
        src={finalPro.thumbnail}
        alt="watchimg"
        className="w-full h-80% object-cover"
      />
      <h3>{finalPro.title}</h3>
      <b>{`  ${finalPro.price}    $`}</b>
    </div>
  );
}
