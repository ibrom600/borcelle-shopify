import { useEffect, useState } from "react";
import { Button, Offcanvas } from "react-bootstrap";
import { APIS } from "../services/Services";
import { toast } from "react-toastify";
import { useApp } from "../context/Context";
import CartElement from "./CartElement";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function CartMenu() {
  const [show, setShow] = useState(false);

  const token = localStorage.getItem("token");
  const { quantityToSend, cart, fetchCart } = useApp();
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, [token]);
  return (
    <>
      <Button className="cart-button" onClick={handleShow}>
        <div className="d-flex flex-column justify-content-center align-items-center">
          <div className="position-relative">
            <svg
              width="25"
              height="25"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.29989 16.7997C5.14491 16.7997 4.21043 17.7447 4.21043 18.8997C4.21043 20.0546 5.14491 20.9996 6.29989 20.9996C7.45487 20.9996 8.39985 20.0546 8.39985 18.8997C8.39985 17.7447 7.45487 16.7997 6.29989 16.7997ZM0 1.04998C0 1.62747 0.472492 2.09996 1.04998 2.09996H2.09996L5.8799 10.0693L4.46242 12.6313C3.69593 14.0383 4.70392 15.7497 6.29989 15.7497H17.8497C18.4272 15.7497 18.8997 15.2772 18.8997 14.6997C18.8997 14.1223 18.4272 13.6498 17.8497 13.6498H6.29989L7.45487 11.5498H15.2772C16.0647 11.5498 16.7577 11.1193 17.1147 10.4683L20.8736 3.65394C21.2621 2.96095 20.7581 2.09996 19.9601 2.09996H4.42042L3.71693 0.598489C3.54894 0.230996 3.17094 0 2.77195 0H1.04998C0.472492 0 0 0.472492 0 1.04998ZM16.7997 16.7997C15.6447 16.7997 14.7102 17.7447 14.7102 18.8997C14.7102 20.0546 15.6447 20.9996 16.7997 20.9996C17.9547 20.9996 18.8997 20.0546 18.8997 18.8997C18.8997 17.7447 17.9547 16.7997 16.7997 16.7997Z"
                fill="#8B96A5"
              />
            </svg>
            <div className="counter">{cart.length}</div>
          </div>
          <div className="word-cart">My cart</div>
        </div>
      </Button>

      <Offcanvas show={show} onHide={handleClose} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>cart</Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          {cart.filter((crt) => crt.product !== null).map((crt, i) => (
            <CartElement
              key={crt.product.id}
              id={crt.product.id}
              img={crt.product.image}
              name={crt.product.name}
              sku={crt.product.sku}
              quantity={crt.quantity}
              price={crt.product.price}
              Sid={crt.id}
            />
          ))}
          <div className="d-flex justify-content-between">
            <div>Subtotal:</div>
            <div>
              {cart .filter((crt) => crt.product).reduce(
                (total, crt) =>
                  total + Number(crt.product.price) * Number(crt.quantity),
                0,
              )}
              $
            </div>
          </div>
          <div>
            <button
              className="btn8 w-100"
              onClick={() => {
                navigate("/checkOut");
              }}
            >
              Check out
            </button>
          </div>
          <div className="text-center mt-1">
            <div>
              <NavLink to="/cart">view cart</NavLink>
            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default CartMenu;
