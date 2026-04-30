import React from "react";

const SourceCard1 = ({ title, price, img }) => {
  return (
    <div
      className="d-flex cvc justify-content-between p-3 sr back-W brdr"
      data-aos="fade-down"
      data-aos-delay="800"
      data-aos-duration="300"
    >
      <div className="">
        <div className="title">{title}</div>
        <div className="price">{price}</div>
      </div>

      <div className="pt-4">
        <img src={img} alt="" />
      </div>
    </div>
  );
};

export default SourceCard1;
