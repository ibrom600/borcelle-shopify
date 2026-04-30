import { Toast, ToastContainer } from "react-bootstrap";
import { useState } from "react";

function MyToast() {
  const [show, setShow] = useState(true);

  const triggerToast = () => setShow(true);

  return (
    <>
      

      <ToastContainer position="top-center" className="p-3">
        <Toast 
          onClose={() => setShow(false)} 
          show={show} 
          delay={2000} 
          autohide
        >
          <Toast.Header>
            <strong className="me-auto">Success</strong>
            <small>Just now</small>
          </Toast.Header>

          <Toast.Body>
            العملية تمت بنجاح!
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
}

export default MyToast;