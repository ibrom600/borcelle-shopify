import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useNavigate } from 'react-router-dom';
const Warning = () => {
    const [show, setShow] = useState(true);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const navigate = useNavigate()

    setTimeout(() => {
        navigate('/')
    }, 6000); 

  return (
    <>
   

      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header>
          <Modal.Title>UnAuthurized</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <div>
                <DotLottieReact
                src="https://lottie.host/687c48d4-0481-4892-9e04-b135759137e6/Gwy1ffCUcC.lottie"
                loop
                autoplay
                />
            </div>
            <div>
                 you don't have accessbilty to this page 
         will be directed to the home page after 5 seconds
            </div>
        
        </Modal.Body>
        <Modal.Footer>
         
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Warning