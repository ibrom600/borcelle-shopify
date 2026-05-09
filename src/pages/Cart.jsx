import { Col, Container, Row } from "react-bootstrap";
import { useApp } from "../context/Context";
import { useEffect } from "react";
import MyCartElement from "../Public-Components/MyCartElement";
import { NavLink } from "react-router";

const Cart = () => {
  const { cart, fetchCart } = useApp();
  useEffect(() => {
    fetchCart();
  }, []);
  return (
    <>
      <div className="top">
        <Container className="mb-4">
          <div className="font mb-3">My Cart : {cart.length}</div>
          <Row>
            <Col lg={9}>
              <Row className="">
                {cart.filter((crt) => crt.product).map((p) => (
                  <MyCartElement
                    name={p.product.name}
                    price={p.product.price}
                    img={p.product.image}
                    quantity={p.quantity}
                    id={p.product.id}
                    Sid={p.id}
                  />
                ))}
              </Row>
            </Col>
            <Col lg={3} className="paa">
              <div className="coupon mb-3">
                <div className="mb-2">have a coupon?</div>
                <div>
                  <div className="d-flex" style={{ width: "100%" }}>
                    <div>
                      <input
                        type="text"
                        className="form-control"
                        style={{ height: "30px" }}
                        placeholder="Add coupon"
                      />
                    </div>
                    <div>
                      <button className="btn9">add</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="coupon">
                <div className="d-flex justify-content-between mb-3">
                  <div>Subtotal:</div>
                  <div>
                    {cart.filter((crt) => crt.product).reduce(
                      (total, crt) =>
                        total +
                        Number(crt.product.price) * Number(crt.quantity),
                      0,
                    )}
                    $
                  </div>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <div>Discount::</div>
                  <div>0</div>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <div>Tax::</div>
                  <div>0</div>
                </div>

                <div
                  className="d-flex justify-content-between mb-3 pt-2"
                  style={{ borderTop: "1px solid grey" }}
                >
                  <div>Subtotal:</div>
                  <div>
                    {cart.filter((crt) => crt.product).reduce(
                      (total, crt) =>
                        total +
                        Number(crt.product.price) * Number(crt.quantity),
                      0,
                    )}
                    $
                  </div>
                </div>
                <div>
                  <NavLink to="/checkOut">
                    <button className="btn10">Check Out</button>
                  </NavLink>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default Cart;
