import React from "react";
import Hero from "../HeroPage/Hero";
import Popular from "../Popular/Popular";
import Offers from "../Offers/Offers";
import NewCollections from "../NewCollections/NewCollections";
import NewsLetter from "../NewsLetter/NewsLetter";
import Footer from "../Footer/Footer";

const Shop = () => {
  return (
    <div>
      <Hero />
      <Popular />
      <Offers/>
      <NewCollections/>
      <NewsLetter/>
    </div>
  );
};

export default Shop;
