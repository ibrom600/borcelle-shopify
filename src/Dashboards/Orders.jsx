import React, { useState, useEffect } from "react";
import { useApp } from "../context/Context";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { APIS } from "../services/Services";
import Loading from "../Public-Components/Loading";
import { div } from "framer-motion/client";

const Orders = ({
  id,
  status,
  total,
  discount,
  payment_type,
  payment_status,
}) => {
  const { cancelOrder, token } = useApp();

  const Cancel = () => cancelOrder(id);

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [loading, setLoading] = useState(false);

  const [orderShow, setOrderShow] = useState({});
  const [productShow, setProductShow] = useState([]);

  useEffect(() => {
    setLoading(true);
    fetch(`${APIS.baseUrl}${APIS.endPoints.order}/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((serverError) => {
            throw new Error(serverError.message);
          });
        }
        return res.json();
      })
      .then((data) => {
        setOrderShow(data.data);
        setProductShow(data.data.orderProducts);
      })
      .catch((err) => console.log(err))
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <div className="order-card">
        <div className="order-header">
          <span className="order-id">Order #{id}</span>
          <span className={`order-status ${status.toLowerCase()}`}>
            {status}
          </span>
        </div>

        <div className="order-info">
          <div>
            <label>Total</label>
            <p>{total}$</p>
          </div>
          <div>
            <label>Discount</label>
            <p>{discount}$</p>
          </div>
          <div>
            <label>Payment Type</label>
            <p>{payment_type}</p>
          </div>
          <div>
            <label>Payment Status</label>
            <p>{payment_status}</p>
          </div>
        </div>

        <div className="d-flex justify-content-between gap-3">
          <Button className="order-btn" onClick={handleShow}>
            View Details
          </Button>

          {status === "PENDING" && (
            <button className="cancel-btn" onClick={Cancel}>
              <i className="bi bi-x-lg"></i> Cancel
            </button>
          )}
        </div>
      </div>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        size="lg"
        className="order-modal"
      >
        <Modal.Header closeButton>
          <Modal.Title>Order #{orderShow.id}</Modal.Title>
        </Modal.Header>
        {!loading ? (
          <div>
            <Modal.Body>
              <div className="modal-summary">
                <div>
                  <label>Status</label>
                  <p>{orderShow.status}</p>
                </div>
                <div>
                  <label>Total</label>
                  <p>{orderShow.total}$</p>
                </div>
                <div>
                  <label>Discount</label>
                  <p>{orderShow.discount}$</p>
                </div>
                <div>
                  <label>Grand Total</label>
                  <p>{orderShow.grand_total}$</p>
                </div>
                <div>
                  <label>Payment Type</label>
                  <p>{orderShow.payment_type}</p>
                </div>
                <div>
                  <label>Payment Status</label>
                  <p>{orderShow.payment_status}</p>
                </div>
              </div>

              <h5 className="modal-section-title">
                Products : ({productShow.length})
              </h5>

              <div className="modal-products">
                {productShow.map((item) => (
                  <div key={item.id} className="modal-product-card">
                    <img src={item.product?.image} alt="" />

                    <div className="modal-product-info">
                      <h6>{item.product?.name || "Unknown Product"}</h6>
                      <p className="desc">{item.product?.description}</p>

                      <div className="meta">
                        <span>Qty: {item.quantity}</span>
                        <span>Price: {item.price}$</span>
                        <span>Base: {item.base_price}$</span>
                        <span>Discount: {item.discount}$</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </Modal.Footer>
          </div>
        ) : (
          <Loading />
        )}
      </Modal>
    </>
  );
};

export default Orders;
