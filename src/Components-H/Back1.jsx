import React from "react";

const Back1 = ({ img, title }) => {
  return (
    <div
      className="img-box"
      data-aos="fade-right"
      data-aos-delay="300"
      data-aos-duration="200"
    >
      <div className="pos">
        <h4 className="mb-3">{title}</h4>
        <button className="btn-1">Source Now</button>
      </div>
      <img src={img} alt="" className="obj-1" />
    </div>
  );
};

export default Back1;
