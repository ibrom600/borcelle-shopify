import React from "react";
import { useApp } from "../context/Context";

const FavouritCard = ({ name, img, desc, price, id }) => {
  const { removeFavourite  , addCart} = useApp();

  const removeFavourit = () => {
    removeFavourite(id);
  };
  const AddCart = () => {
    addCart(id);
  };

  return (
    <>
      <div className="f-card">
        <div className="fit">
          <img src={img} alt="" />
        </div>
        <div className="mt-2 line">{name}</div>

        <div className="ps-2 font-price">USD {price}.00$</div>
        <div className=" mb-2">
          <span className="star-color">
            <i class="bi bi-star-fill ps-2 pe-1"></i>
            <i class="bi bi-star-fill pe-1"></i>
            <i class="bi bi-star-fill pe-1"></i>
            <i class="bi bi-star-fill pe-1"></i>
            <i class="bi bi-star-fill pe-1"></i>
          </span>
        </div>
        <div className="">
          <button className="remove" onClick={removeFavourit}>
            remove
          </button>
          <button className="addd" onClick={AddCart}>
           <i className="bi bi-cart-plus"></i> add 
          </button>
        </div>
      </div>
    </>
  );
};

export default FavouritCard;
