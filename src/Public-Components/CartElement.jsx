import React, { useState } from "react";
import { useApp } from "../context/Context";
const CartElement = ({ img, name, sku, quantity, price, id, Sid }) => {
  const [isDis, setDis] = useState(false);
  const [isDis2, setDis2] = useState(false);

  const { addCart, removeCart, minusCart } = useApp();
  const add = (id) => {
    addCart(id);
  };
  const remove = (Sid) => {
    removeCart(Sid);
  };
  const minus = () => {
    minusCart(id);
  };
  return (
    <div className="d-flex justify-content-between br">
      <div className="d-flex justify-content-start gap-2">
        <div className="thumb2">
          <img src={img} alt="" />
        </div>

        <div>
          <div className="name">{name}</div>
          <div className="sku">{sku}</div>

          <div className="d-flex gap-2 mt-3">
            <div className="d-flex align-items-center gap-2 prev-button">
              <div>
                <button
                  onClick={() => {
                    minus(id);
                  }}
                  disabled={quantity === 1}
                >
                  -
                </button>
              </div>

              <div>{quantity}</div>

              <div>
                <button
                  onClick={() => {
                    add(id);
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <button
                className="btn zx"
                onClick={() => {
                  remove(Sid);
                }}
              >
                <i className="bi bi-trash-fill trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="d-flex f justify-content-end pt-5">
        {Number(price) * Number(quantity)}$
      </div>
    </div>
  );
};

export default CartElement;
