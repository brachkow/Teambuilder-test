"use client";
import { useMemo, useState } from "react";
import { BannerDataTypes, ProductsTypes } from "../app/page";
import FooterBanner from "../comps/FooterBanner";
import MainBanner from "./MainBanner";
import Products from "../app/Products";

interface HomeProps {
  products: ProductsTypes[];
  bannerData: BannerDataTypes[];
}

enum Sort {
  ASCENDING = "ascending",
  DESCENDING = "descending",
}

const Home = ({ products, bannerData }: HomeProps) => {
  const [sort, setSort] = useState<Sort>(Sort.ASCENDING);

  // I decided to handle sorting on frontend because we don't have pagination and we load all the products at once.
  // Of course if we had pagination, we would handle sorting on the backend.
  const sortedProducts = useMemo(() => {
    return products.sort((a, b) => {
      return sort === Sort.ASCENDING ? a.price - b.price : b.price - a.price;
    });
  }, [products, sort]);

  return (
    <main>
      {/* === MAIN BANNER  */}
      <MainBanner banner={bannerData[0]} />

      <section className="  mb-4 flex items-center flex-col">
        <h1
          className=" headTitle px-8 py-4 sm:py-2 sm:text-4xl text-2xl text-secondary
         font-sans font-extrabold sm:rounded-t-3xl"
        >
          Best Selling Headphones
        </h1>
        {/* <p className=" text-base text-secondary">Best in the Market</p> */}
      </section>

      {/* === FILTERS  */}
      <section className="lg:mx-20">
        <label>
          Sort by: <select onChange={(e) => setSort(e.target.value as Sort)}>
            <option value={Sort.ASCENDING}>Low to High</option>
            <option value={Sort.DESCENDING}>High to Low</option>
          </select>
        </label>
      </section>

      {/* === SHOW PRODUCTS  */}
      <section
        className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4
       lg:mx-20 overflow-hidden
      "
      >
        {/* === MAP PRODUCTS  */}
        {sortedProducts?.map((products: ProductsTypes) => {
          return <Products key={products._id} products={products} />;
        })}
      </section>

      {/* ==== FOOTER BANNER  */}
      <FooterBanner bannerData={bannerData && bannerData[1]} />
    </main>
  );
};

export default Home;
