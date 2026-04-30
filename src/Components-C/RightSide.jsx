import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Spinner from "react-bootstrap/Spinner";
import { toast } from "react-toastify";
import { Typewriter } from "react-simple-typewriter";

const RightSide = () => {
  const [senderInfo, setInfo] = useState({
    type: "EMAIL",
    email: "",
    phone: "",
    message: "",
    tempUserId: null,
  });
  const [placehold, setPlace] = useState("ex : user@gmail.com");
  const [loading, setLoading] = useState(false);

  // /*modal*/
  // const [show, setShow] = useState(false);
  // const handleClose = () => setShow(false);
  // const handleShow = () => setShow(true);

  let baseUrl = "https://training.tamkeen-dev.com/tamkeenstore/public/api";
  let endPoint = "/contact";

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    fetch(`${baseUrl}${endPoint}`, {
      method: "post",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "Accept-Language": "ar",
      },
      body: JSON.stringify(senderInfo),
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status !== 404) {
            return res.json().then((serverError) => {
              throw new Error(serverError.message);
            });
          } else {
            throw new Error("Something went wrong!");
          }
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
        // setShow(true);
        setLoading(true);
        toast.success("sent has success");
      })
      .catch((err) => {
        // alert(err.message);
        toast.error(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleSelect = (e) => {
    if (e.target.value === "EMAIL") {
      setInfo({
        ...senderInfo,
        type: "EMAIL",
        phone: "",
      });
      setPlace("ex : user@gmail.com");
    } else {
      setInfo({
        ...senderInfo,
        type: "PHONE",
        email: "",
      });
      setPlace("ex : 09**********");
    }
  };

  const handleInput = (e) => {
    if (senderInfo.type === "EMAIL") {
      setInfo({
        ...senderInfo,
        email: e.target.value,
        phone: "",
      });
    } else {
      setInfo({
        ...senderInfo,
        phone: e.target.value,
        email: "",
      });
    }
    if (senderInfo.type === "PHONE") {
      e.target.value = e.target.value.replace(/\D/g, "");
    }
  };
  const handleText = (e) => {
    setInfo({
      ...senderInfo,
      message: e.target.value,
    });
  };

  return (
    <div>
      <div className="mb-3">
        <h2>
          <Typewriter
            words={["Get in Touch", "Contact Us"]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={70}
            delaySpeed={500}
          />
        </h2>
      </div>
      <form action="">
        <div className="">
          <div className="mb-4">
            <label htmlFor="s">CHOOSE THE WAY</label>
            <select
              className="form-select inpo"
              name=""
              id="s"
              onChange={handleSelect}
            >
              <option value="EMAIL">Email</option>
              <option value="PHONE">Phone</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="i">{senderInfo.type}</label>
            <input
              id="i"
              type={senderInfo.type === "EMAIL" ? "email" : "tel"}
              placeholder={placehold}
              required
              onInput={handleInput}
              className="form-control inpo"
            />

            {senderInfo.type === "PHONE" &&
            senderInfo.phone.length != 10 &&
            senderInfo.phone.length != 0 ? (
              <div className="alert alert-danger">
                this field must be 10 numbers
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
        <div className="mb-3">
          <textarea
            className="form-control"
            rows={10}
            name=""
            id=""
            required
            onInput={handleText}
          ></textarea>
        </div>
        <div className="text-center">
          <button
            type="submit"
            className="btn5"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              //
              <Spinner animation="border" />
            ) : (
              "Send"
            )}
          </button>
        </div>
      </form>
      {/* <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
            <Modal.Title> 
                
            </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className='d-flex flex-column justify-content-center align-items-center'>
                    <div className='succ'>
                        <DotLottieReact
                        src="https://lottie.host/fa99e6b3-829a-4c1f-82bf-cb5a7c18f3a6/D7X1h4iJBx.lottie"
                        loop
                        autoplay
                        />
                    </div> 
                    <div className='sss'>
                        Sent Successfully
                    </div>
                   

                </div>
                 
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Close
                </Button>
            </Modal.Footer>
      </Modal> */}
    </div>
  );
};

export default RightSide;
