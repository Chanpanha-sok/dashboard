
"use client"

import { useEffect, useState } from "react";
import { ProductCardComponent } from "./ProductCardComponent";
import Link from "next/link";


export default function ProductCardListComponents() {
  // create state 
  const [products, setProducts] = useState([]);

  // create effect for side-effect (api, web socket)
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api/products`);

        if (!response.ok) {
          setProducts([]);
          return;
        }

        const data = await response.json();
        const nextProducts = Array.isArray(data?.products)
          ? data.products
          : Array.isArray(data)
            ? data
            : [];

        setProducts(nextProducts);
      } catch (error) {
        console.error("Failed to load products:", error);
        setProducts([]);
      }
    }

    fetchData();
  }, [])

  // There are 3 dependencies of useEffect hook
  // 1. empty depedencies
  // 2. array dependencies [] : mount once but use forever 
  // 3. array list dependencies : [id], [uuid]

  return (
    <section className="container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-8 gap-8 mx-auto">
      {
        products?.map(({id,images, title, description, price}) => (
         <Link href={`/products/${id}`} >
           <ProductCardComponent
            key={title}
            images={images}
            title={title}
            description={description}
            price={price} />
         </Link>
        ))
      }
    </section>
  )
}
