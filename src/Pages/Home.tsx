import React from "react";
import Hero from "../Components/Hero";
import Brands from "../Components/Brands";
import Latestoffer from "../Components/Latestoffer";
import Service from "../Components/Service";
import Layout from "../Layout/Layout";

const Home = () => {
  return (
    <div>
      <Layout>
        <Hero />
        <Brands />
        <Latestoffer />
        <Service />
      </Layout>
    </div>
  );
};

export default Home;
