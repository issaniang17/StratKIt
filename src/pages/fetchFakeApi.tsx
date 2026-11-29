import axios from "axios";
import { useEffect, useState } from "react";

// https://fooapi.com/api/products
type dataProps = {
  id: string;
  title: string;
  description: string;
  brand: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
};
const FetchFakeApi = () => {
  const [products, setProducts] = useState<dataProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState<string | null>(null);
  useEffect(() => {
    axios
      .get("https://fooapi.com/api/products")
      .then((resp) => setProducts(resp.data.data))
      .catch((err) => setErreur(err))
      .finally(() => setLoading(false));
  });
  if(loading){
    return (
        
<div
  className="flex flex-col bg-neutral-300 w-56 h-64 animate-pulse rounded-xl p-4 gap-4"
>
  <div className="bg-neutral-400/50 w-full h-32 animate-pulse rounded-md"></div>
  <div className="flex flex-col gap-2">
    <div className="bg-neutral-400/50 w-full h-4 animate-pulse rounded-md"></div>
    <div className="bg-neutral-400/50 w-4/5 h-4 animate-pulse rounded-md"></div>
    <div className="bg-neutral-400/50 w-full h-4 animate-pulse rounded-md"></div>
    <div className="bg-neutral-400/50 w-2/4 h-4 animate-pulse rounded-md"></div>
  </div>
</div>

    )
  }
  if(erreur){
    return (
        <div>
            Erreur : {erreur}
        </div>
    )
  }
  return <div className="flex justify-center gap-5 items-center flex-wrap px-10 py-20">
        {products.map(product =>(
            <div key={product.id} className="border-amber-200 p-4 text-lg flex flex-col items-center border rounded-2xl hover:cursor-pointer transition-all duration-300 ease-in hover:scale-105 w-1/3">
                <h3 className="my-2 underline">{product.title}</h3>
                <p>{product.description}</p>
                <div className="flex gap-5 justify-between my-5">
                    <p className="rounded-full border text-center p-4">{product.brand}</p>
                    <p className="rounded-full border text-center p-4">{product.category}</p>
                </div>
                <div>
                    <p>Price : {product.price}</p>
                    <p>Rating : {product.rating}</p>
                    <p>Stock : {product.stock}</p>
                </div>
            </div>
        ))}
  </div>;
};

export default FetchFakeApi;
