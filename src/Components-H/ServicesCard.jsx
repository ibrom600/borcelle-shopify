import React from "react";

const ServicesCard = ({ img, iconImg, desc }) => {
  return (
    <div className="extra mb-3">
      <div className="count">
        <img src={img} className="imu" alt="" />
      </div>
      <div className="p-3 posi">
        <div className="txt">{desc}</div>
        <div className="icon">
          <img src={iconImg} alt="" />
        </div>
      </div>
    </div>
  );
};

export default ServicesCard;
