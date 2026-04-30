import "bootstrap-icons/font/bootstrap-icons.css";
import { NavLink } from "react-router-dom";
import { APIS } from "../services/Services";
import { toast } from "react-toastify";
import { useState } from "react";
import { useApp } from "../context/Context";
import { Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Spinner from "react-bootstrap/Spinner";

const Product = ({
  img,
  desc,
  price,
  cls,
  name,
  id,
  products,
  setProducts,
}) => {
  const { token } = useApp();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [loading, setLoading] = useState(false);
  const [loading2, setLoading2] = useState(false);

  // -----------------------------
  //   EDIT STATE
  // -----------------------------
  const [editData, setEditData] = useState({
    name: name,

    price: price,
    category_id: "",
  });

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const Delete = () => {
    setLoading2(true);
    fetch(`${APIS.baseUrl}${APIS.endPoints.product}/${id}`, {
      method: "DELETE",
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
        toast.success("Deleted");
        setProducts((prev) => prev.filter((p) => p.id !== id));
        setShow(false);
      })
      .catch()
      .finally(() => {
        setLoading2(false);
      });
  };

  // -----------------------------
  //   UPDATE PRODUCT
  // -----------------------------
  const update = () => {
    setLoading(true);
    fetch(`${APIS.baseUrl}${APIS.endPoints.product}/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editData),
    })
      .then((res) => {
        if (!res.ok) {
          return res.json().then((serverError) => {
            throw new Error(serverError.message);
          });
        }
        return res.json();
      })
      .then((updated) => {
        toast.success("Updated Successfully");

        setProducts((prev) =>
          prev.map((p) => (p.id === id ? updated.data : p)),
        );
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <Col lg={4}>
        <div className="cls2">
          <div className="cent">
            <div className="het">
              <img src={img ? img : "public/imgs/bigHead.png"} alt="" />
            </div>
          </div>

          <div className="w-100 ps-2 pe-2 p">
            <div className="d-flex justify-content-between">
              <div className="titles">{name}</div>

              <button className="btn13" onClick={handleShow}>
                <i className="bi bi-pencil-square"></i>{" "}
              </button>
            </div>

            <div className="pricey font-price">USD {price}$</div>
            <div className="lk">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum
              esse modi,
            </div>

            <div>
              <button className="btn14" onClick={Delete}>
                {loading2 ? (
                  <Spinner animation="border" role="status" className="s">
                    <span className="visually-hidden">Loading...</span>
                  </Spinner>
                ) : (
                  <div>
                    <i class="bi bi-trash-fill"></i> Delete
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </Col>

      {/* -----------------------------
            EDIT MODAL
      ------------------------------ */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="form-group mb-3">
            <label>Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={editData.name}
              onChange={handleEditChange}
            />
          </div>

          <div className="form-group mb-3">
            <label>Price</label>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              name="price"
              className="form-control"
              value={editData.price}
              onChange={handleEditChange}
            />
          </div>

          <div className="form-group mb-3">
            <label>Category</label>
            <select
              name="category_id"
              className="form-control"
              value={editData.category_id}
              onChange={handleEditChange}
            >
              <option value="">Select</option>
              <option value="1">Electronics</option>
              <option value="7">Mobiles</option>
              <option value="3">Home</option>
              <option value="4">Accessories</option>
            </select>
          </div>
        </Modal.Body>

        <Modal.Footer>
          <Button
            className="b"
            onClick={() => {
              update();
            }}
          >
            {loading ? (
              <Spinner animation="border" role="status" className="s">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            ) : (
              "Save Changes"
            )}
          </Button>

          <Button variant="secondary" className="w-100" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Product;
