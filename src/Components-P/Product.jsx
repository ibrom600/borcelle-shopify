import "bootstrap-icons/font/bootstrap-icons.css";
import { NavLink } from "react-router-dom";
import { APIS } from "../services/Services";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useApp } from "../context/Context";
import Spinner from "react-bootstrap/Spinner";
import { div } from "framer-motion/client";

const Product = ({ img, desc, price, cls, name, id }) => {
  const token = localStorage.getItem("token");
  const [isFav, setIsFav] = useState(false);
  const [isDis, setDis] = useState(false);

  const {
    cart,
    addCart,
    addFavourite,
    removeFavourite,
    favourites,
    loadingId,
  } = useApp();

  const addFavourit = () => {
    addFavourite(id);
  };

  const removeFavourit = () => {
    removeFavourite(id);
  };

  const add = () => {
    addCart(id);
  };

  useEffect(() => {
    setIsFav(favourites.some((f) => f.product?.id === id));
  }, [favourites, id]);
  return (
    <>
      <div
        className={`${cls} `}
        data-aos="fade-down"
        data-aos-delay="300"
        data-aos-duration="400"
      >
        <div className="cent">
          <div className="het">
            <img src={img ? img : "public/imgs/bigHead.png"} alt="" />
          </div>
        </div>

        <div className="w-100 ps-2 pe-2 position-relative p">
          <div className="d-flex justify-content-between">
            <div className="titles">{name}</div>
            <div>
              {isFav ? (
                <button className="lik" onClick={removeFavourit}>
                  <i className="bi bi-suit-heart-fill text-danger"></i>
                </button>
              ) : (
                <button className="lik" disabled={isDis} onClick={addFavourit}>
                  <i className="bi bi-suit-heart-fill"></i>
                </button>
              )}
            </div>
          </div>
          <div className="pricey font-price">USD {price}$</div>
          <div className="lk">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum esse
            modi,
          </div>
          <div className="sa text-center rowwhide ">
            <div className="mt-3">
              <button className="add w-100" onClick={add}>
                <i className="bi bi-cart-plus"></i> Add to cart
              </button>
            </div>
            <div className="linka">
              <NavLink to={`/product/${id}`}>view Details</NavLink>
            </div>
          </div>
        </div>

        <div className="sa text-center d ">
          <div className="mt-3">
            <button
              className="add w-100"
              onClick={add}
              disabled={loadingId === id}
            >
              {loadingId === id ? (
                <Spinner
                  animation="border"
                  role="status"
                  style={{ width: "18px", height: "18px" }}
                >
                  <span className="visually-hidden">Loading...</span>
                </Spinner>
              ) : (
                <div>
                  <i className="bi bi-cart-plus"></i> <span>Add to cart</span>
                </div>
              )}
            </button>
          </div>
          <div className="linka">
            <NavLink to={`/product/${id}`}>view Details</NavLink>
          </div>
        </div>

        {/* <i class="bi bi-cart-plus"></i> */}
      </div>
    </>
  );
};
export default Product;
