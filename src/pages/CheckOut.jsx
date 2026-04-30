import { useContext, useEffect, useState } from "react";
import Spinner from "react-bootstrap/Spinner";
import { NavLink } from "react-router";
import { useNavigate } from "react-router-dom";
import { APIS } from "../services/Services";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Col, Container, Row } from "react-bootstrap";
import { useApp } from "../context/Context";
import MyCartElement from "../Public-Components/MyCartElement";

const CheckOut = () => {
  const navigate = useNavigate();

  const { cart, setCart, fetchCart, token, setOrderr, orderr, order } =
    useApp();
  useEffect(() => {
    fetchCart();
  }, []);

  const pay = () => {
    order().then((data) => {
      toast.success("Payment Completed");
      navigate("/products");
    });
  };

  return (
    <div className="login-screen">
      <div className="S1 text-start">
        <div className="layer">
          <h1 className="color Sline text-start">Payment Method</h1>
          <h5 className="color Sline text-start">Pick your payment method</h5>
          <div className="text-start color lineS">
            <div>
              <div
                className="d-flex justify-content-between align-items-center mb-3"
                style={{ gap: "245px" }}
              >
                <div className="cash">
                  <label htmlFor="C1">Cash</label>
                </div>
                <div>
                  <input
                    type="radio"
                    value="CASH"
                    id="C1"
                    name="pay"
                    className="radio"
                    defaultChecked
                  />
                </div>
              </div>

              <div
                className="d-flex justify-content-between align-items-center mb-3"
                style={{ gap: "255px" }}
              >
                <div>
                  <label htmlFor="C2">
                    <div style={{ width: "70px", height: "70px" }}>
                      <img
                        src="/imgs/syrialtel.png"
                        alt=""
                        style={{ width: "100%" }}
                      />
                    </div>
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    value="CASH"
                    id="C2"
                    className="radio"
                    name="pay"
                    onChange={(e) => {
                      setOrderr({ ...orderr, payment: e.target.value });
                    }}
                  />
                </div>
              </div>

              <div
                className="d-flex justify-content-between align-items-center mb-3"
                style={{ gap: "255px" }}
              >
                <div>
                  <label htmlFor="C3">
                    <div style={{ width: "70px", height: "70px" }}>
                      <img
                        src="/imgs/MTN.png"
                        alt=""
                        style={{ width: "100%" }}
                      />
                    </div>
                  </label>
                </div>
                <div>
                  <input
                    type="radio"
                    className="radio"
                    value="CASH"
                    id="C3"
                    name="pay"
                    onChange={(e) => {
                      setOrderr({ ...orderr, payment: e.target.value });
                    }}
                  />
                </div>
              </div>
              <h5>Notes</h5>
              <textarea
                name=""
                className="note"
                id=""
                onInput={(e) => {
                  setOrderr({ ...orderr, note: e.target.value });
                }}
                placeholder="type . . ."
              ></textarea>
            </div>
          </div>
        </div>
      </div>
      <div className="S2 S22">
        <div className="frm2 or2">
          {cart.map((p) => (
            <MyCartElement
              name={p.product.name}
              price={p.product.price}
              img={p.product.image}
              quantity={p.quantity}
              id={p.product.id}
              Sid={p.id}
            />
          ))}
        </div>

        <div
          className="d-flex justify-content-between mb-3 mt-3 pt-2"
          style={{ borderTop: "1px solid grey" }}
        >
          <div>Subtotal:</div>
          <div>
            {cart.reduce(
              (total, crt) =>
                total + Number(crt.product.price) * Number(crt.quantity),
              0,
            )}
          </div>
        </div>
        <button className="btn12" disabled={cart.length === 0} onClick={pay}>
          Confirm
        </button>
      </div>
    </div>
  );
};

export default CheckOut;
