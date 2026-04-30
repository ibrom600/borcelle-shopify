import React from "react";

const Offers = ({ title, src, sale }) => {
  return (
    <div
      className="card1 brdr back-W"
      data-aos="fade-down"
      data-aos-delay="300"
      data-aos-duration="500"
    >
      <div>
        <img src={src} alt="" />
      </div>
      <div className="">{title}</div>
      <div className="sale">{sale}</div>
    </div>
  );
};

export default Offers;
