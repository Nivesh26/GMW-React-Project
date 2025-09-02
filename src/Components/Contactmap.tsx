import React from "react";

const Contactmap = () => {
  return (
    <div>
      <section className="mt-[-5px]">
        <iframe
          src="https://www.google.com/maps?q=Pulchowk,%20Lalitpur&output=embed"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          title="Map Location"
        ></iframe>
      </section>
    </div>
  );
};

export default Contactmap;
