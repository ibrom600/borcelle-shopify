import React, { useEffect, useState } from "react";
import { APIS } from "../services/Services";
import { Col, Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Spinner from "react-bootstrap/Spinner";
import { useNavigate } from "react-router";
import Loading from "../Public-Components/Loading";
import { toast } from "react-toastify";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

const Profile = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    Fancybox.bind("[data-fancybox='gallery']", {
      Thumbs: {
        autoStart: true,
      },
    });

    return () => {
      Fancybox.destroy();
    };
  }, []);

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  const [form, setForm] = useState({
    name: "",
    number: "",
    email: "",
    src: "",
  });

  const [id, setId] = useState("");
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [loading, setLoading] = useState(false);
  const [loading2, setLoading2] = useState(false);

  useEffect(() => {
    fetch(`${APIS.baseUrl}${APIS.endPoints.profile}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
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
        setLoading2(true);
        setId(data.data.user.id);
        setForm({
          name: data.data.user.name,
          number: data.data.user.phone,
          src: data.data.user.image,
          email: data.data.user.email,
        });
      });
  }, []);

  const Edit = () => {
    const dataToSend = new FormData();

    dataToSend.append("name", form.name ? form.name : "");
    dataToSend.append("email", form.email ? form.email : "");
    dataToSend.append("phone", form.number ? form.number : "");

    if (form.src instanceof File) {
      dataToSend.append("image", form.src);
    }

    setLoading(true);

    fetch(`${APIS.baseUrl}${APIS.endPoints.customer}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-Language": "ar",
        Authorization: `Bearer ${token}`,
      },
      body: dataToSend,
    })
      .then((res) => {
        return res.json().then((response) => {
          if (!res.ok) {
            throw new Error(response.message || "Update failed");
          }
          return response;
        });
      })
      .then((data) => {
        toast.success("Profile Updated Successfully");

        setForm({
          name: data.data.user.name,
          number: data.data.user.phone,
          email: data.data.user.email,
          src: data.data.user.image,
        });

        setShow(false);
      })
      .catch((err) => {
        toast.error(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  if (!loading2) return <Loading />;

  if (!token) return null;

  return (
    <div className="profile-page-custom">
      {/* Header */}
      <div className="profile-header-custom" data-aos="fade-down">
        <a data-fancybox="gallery" href={form.src}>
          <img
            src={form.src}
            className="profile-avatar-custom"
            alt=""
            style={{ cursor: "zoom-in" }}
          />
          {/* onClick={() => {
                  
                }} */}
        </a>
        <h2 className="profile-name-custom">{form.name}</h2>
        <p className="profile-email-custom">{form.email}</p>
        <div>
          <button className="profile-edit-btn-custom me-1" onClick={()=>{
            localStorage.removeItem("token");

            window.location.href = "/";
          }}>
            <i className="bi bi-box-arrow-right"></i> Log out
          </button>
          <button className="profile-edit-btn-custom" onClick={handleShow}>
            Edit Profile
          </button>
        </div>
       
      </div>

      <Container className="mt-5">
        <Row className="gy-4">
          {/* Account Info */}
          <Col lg={6}>
            <div className="profile-card-custom" data-aos="fade-right">
              <h4>Account Information</h4>
              <p>
                <strong>ID:</strong> {id}
              </p>
              <p>
                <strong>Name:</strong> {form.name}
              </p>
              <p>
                <strong>Email:</strong> {form.email}
              </p>
              <p>
                <strong>Phone:</strong> {form.number}
              </p>
            </div>
          </Col>

          <Col lg={6}>
            <div className="profile-card-custom" data-aos="fade-left">
              <h4>My Orders</h4>
              <p>
                Order #12345 —{" "}
                <span className="status delivered">Delivered</span>
              </p>
              <p>
                Order #12346 —{" "}
                <span className="status transit">In Transit</span>
              </p>
              <p>
                Order #12347 —{" "}
                <span className="status cancelled">Cancelled</span>
              </p>
            </div>
          </Col>

          <Col lg={6}>
            <div className="profile-card-custom" data-aos="fade-right">
              <h4>Shipping Addresses</h4>
              <p>Home Address</p>
              <p>Work Address</p>
              <button className="profile-add-btn-custom">
                + Add New Address
              </button>
            </div>
          </Col>

          <Col lg={6}>
            <div className="profile-card-custom" data-aos="fade-left">
              <h4>Payment Methods</h4>
              <p>Visa **** 1234</p>
              <p>PayPal</p>
              <button className="profile-add-btn-custom">
                + Add Payment Method
              </button>
            </div>
          </Col>
        </Row>
      </Container>

      <Modal show={show} onHide={handleClose} centered>
        <form onSubmit={(e) => e.preventDefault()}>
          <Modal.Header closeButton>
            <Modal.Title>Editing Profile</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <div className="text-center mb-4">
              <img
                src={
                  form.src instanceof File
                    ? URL.createObjectURL(form.src)
                    : form.src
                }
                className="profile-avatar-edit-custom"
                alt=""
              />
            </div>

            <label className="fw-bold mb-1">Profile Photo</label>
            <input
              type="file"
              className="form-control mb-3"
              onChange={(e) => setForm({ ...form, src: e.target.files[0] })}
            />

            <label className="fw-bold mb-1">Full Name</label>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter new name"
              value={form.name}
              onInput={(e) => setForm({ ...form, name: e.target.value })}
            />

            <label className="fw-bold mb-1">Email Address</label>
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter new email"
              value={form.email}
              onInput={(e) => setForm({ ...form, email: e.target.value })}
            />

            <label className="fw-bold mb-1">Phone Number</label>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter new number"
              value={form.number}
              onInput={(e) => setForm({ ...form, number: e.target.value })}
            />
          </Modal.Body>

          <Modal.Footer>
            <button className="btn12" onClick={Edit}>
              {loading ? <Spinner animation="border" /> : "Save"}
            </button>
            <Button variant="secondary" className="w-100" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </form>
      </Modal>
    </div>
  );
};

export default Profile;
