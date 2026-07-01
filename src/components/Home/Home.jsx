import React from "react";
import Banner from "./Banner";
import Page from "./Page";
import DeliverySection from "./DeliverySection";



const Home = () => {
// PRODUIT FINAL

  return (
    <>
      <div className="d-flex justify-content-center ">
        <Banner />
      </div>
      <Page />
      <DeliverySection />
    </>
  );
};

export default Home;
