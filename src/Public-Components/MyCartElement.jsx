import React from "react";
import { Col } from "react-bootstrap";
import { useApp } from "../context/Context";

const MyCartElement = ({ name, price, img, quantity, id, Sid }) => {
  const { addCart, minusCart, removeCart } = useApp();

  const add = () => {
    addCart(id);
  };
  const remove = () => {
    removeCart(Sid);
  };
  const minus = () => {
    minusCart(id);
  };
  return (
    <>
      <Col lg={12} className="">
        <div className="d-flex w-100 sf">
          <div className="cart-img">
            <img src={img} alt="" />
          </div>
          <div></div>

          <div className="pe-3 ps-2 pt-2 w-100">
            <div className="d-flex justify-content-between  w-100">
              <div>{name}</div>
              <div className="pricey">{Number(price) * Number(quantity)}$</div>
            </div>

            <div className="d-flex justify-content-between  w-100">
              <div className="price">
                Size: medium, Color: blue, Material:wdqwf32 <br /> f 34g Plastic
                Seller:
              </div>
              <div>
                <div className="d-flex align-items-center mt-3 gap-2 prev-button">
                  <div>
                    <button onClick={minus} disabled={quantity === 1}>
                      -
                    </button>
                  </div>

                  <div>{quantity}</div>

                  <div>
                    <button onClick={add}>+</button>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <button className="bt" onClick={remove}>
                Remove
              </button>
            </div>
          </div>
        </div>
      </Col>
    </>
  );
};

export default MyCartElement;
