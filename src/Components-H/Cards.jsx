import React from "react";

const Cards = ({ img, desc, price }) => {
  return (
    <div className="pos2 brdr">
      <div className="trans">
        <div>
          <img src={img} alt="" className="w-100 im" />
        </div>
        <div>{price}</div>
        <div>{desc}</div>
      </div>
      <div className="anime"></div>
    </div>
  );
};

export default Cards;
