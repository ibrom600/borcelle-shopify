import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import RightSide from "../Components-C/RightSide";
import Map from "../Components-C/Map";
import { motion } from "framer-motion";

const ContactUs = () => {
  return (
    <div>
      <div className="top">
        <Container>
          <div className="b1 mb-5">
            <Row>
              <Col lg={6}>
                <div className="p-4">
                  <RightSide />
                </div>
              </Col>
              <Col lg={6}>
                <Map />
              </Col>
            </Row>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default ContactUs;
