import React from "react";
import Layout from "../Layout/Layout";
import Contacthero from "../Components/Contacthero";
import Contactform from "../Components/Contactform";
import Contactmap from "../Components/Contactmap";

const Contact = () => {
  return (
    <div>
      <Layout>
        <Contacthero />
        <Contactform />
        <Contactmap />
      </Layout>
    </div>
  );
};

export default Contact;
