import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Offcanvas from "react-bootstrap/Offcanvas";
import MenuToggle from "./MenuToggle";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { NavLink } from "react-router";
import { useApp } from "../context/Context";
import { div } from "framer-motion/client";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

function Example() {
  const { fetchProfile, formm, token } = useApp();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
    Fancybox.bind("[data-fancybox='gallery']", {});
  }, []);
  useEffect(() => {
    fetchProfile();
  }, []);
  return (
    <>
      <div className="nonee">
        <Button className="btn7" onClick={handleShow}>
          <div>
            <i class="bi bi-list-ul"></i>
          </div>
        </Button>

        <Offcanvas show={show} onHide={handleClose}>
          <Offcanvas.Header closeButton className="">
            <Offcanvas.Title></Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="p-3 pt-0">
            <div className="side-border">
              <div className="p-image">
                <a
                  data-fancybox="gallery"
                  href={formm.src ? formm.src : "/imgs/OIP.webp"}
                >
                  <img
                    src={formm.src ? formm.src : "/imgs/OIP.webp"}
                    alt=""
                    style={{ cursor: "zoom-in" }}
                  />
                </a>
              </div>

              <div className="linkk ms-4 mt-2 ">
                {formm.name ? (
                  formm.name
                ) : (
                  <div className="d-flex gap-2 mt-2">
                    <NavLink to="/login" className="linkk">
                      <div className="linkk ms-4">Sign In</div>
                    </NavLink>{" "}
                    <div>|</div>{" "}
                    <NavLink to="/register" className="linkk">
                      <div className="linkk">register</div>
                    </NavLink>
                  </div>
                )}
              </div>
              <div className="ms-4">{formm.email}</div>
            </div>
            <div className="side-border">
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i class="bi bi-house-door icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">Home</div>
                  </div>
                </NavLink>
              </div>
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/products">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i class="bi bi-list icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">Categories</div>
                  </div>
                </NavLink>
              </div>
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/favourite">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i class="bi bi-heart icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">Favorites</div>
                  </div>
                </NavLink>
              </div>
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/cart">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i class="bi bi-basket3 icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">My Cart</div>
                  </div>
                </NavLink>
              </div>
            </div>
            <div className="side-border">
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/profile">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i className="bi bi-person-circle icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">My profile</div>
                  </div>
                </NavLink>
              </div>
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/contactUs">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i class="bi bi-headset icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">Contact Us</div>
                  </div>
                </NavLink>
              </div>
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/faq">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i class="bi bi-question-circle icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">FAQ</div>
                  </div>
                </NavLink>
              </div>
            </div>
            <div className="side-border">
              <div className="p-2 ps-4 hover-side">
                <NavLink to="/dash">
                  <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i class="bi bi-sliders2-vertical icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">Dashboard</div>
                  </div>
                </NavLink>
              </div>
              <div
                className="p-2 ps-4 hover-side"
                onClick={() => {
                  localStorage.removeItem("token");

                  window.location.href = "/";
                }}
              >
                <NavLink to="">
                  {token
                  ?
                    <div className="d-flex align-items-center gap-4 ">
                    <div>
                      <i className="bi bi-box-arrow-left icon-sidebar"></i>
                    </div>
                    <div className="nav-sidebar">
                      
                        Log out
                     
                      
                    </div>
                  </div>
                  :
                    <div></div>
                  }
                  
                </NavLink>
              </div>
            </div>
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  );
}

export default Example;
