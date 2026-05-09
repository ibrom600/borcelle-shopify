import React from "react";
import { Col, Container, Row, Nav } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Tabs from "react-bootstrap/Tabs";
import Tab from "react-bootstrap/Tab";
import Tab1 from "../Dashboards/Tab1";
import Tab2 from "../Dashboards/Tab2";
import { Navigate, useNavigate } from "react-router-dom";
import Tab3 from "../Dashboards/Tab3";
import Warning from "../Dashboards/Warning";

const Dashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  if (!token) {
    return <Warning/>
  }
  return (
    <>
      <Container className="dash pe-0" style={{ border: "1px solid" }}>
        <Row className="p-0">
          <Tab.Container defaultActiveKey="tab1">
            <Row className="p-0">
              <Col lg={1} xs={2} className="border-end p-0  h">
                <div className="mm">
                  <Nav variant="pills" className="flex-column">
                    <Nav.Item>
                      <Nav.Link eventKey="tab1">
                        <div className="py-2">
                          <i className="bi bi-house-door-fill"></i>{" "}
                          <span className="o">Home</span>
                        </div>
                      </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                      <Nav.Link eventKey="tab2">
                        <div className="py-2">
                          <i className="bi bi-basket3-fill"></i>{" "}
                          <span className="o">Orders</span>
                        </div>
                      </Nav.Link>
                    </Nav.Item>

                    <Nav.Item>
                      <Nav.Link eventKey="tab3">
                        <div className="py-2">
                          <i className="bi bi-archive-fill"></i>{" "}
                          <span className="o">Products</span>
                        </div>
                      </Nav.Link>
                    </Nav.Item>
                  </Nav>
                  <div
                    className="w"
                    onClick={() => {
                      navigate("/");
                    }}
                    style={{ cursor: "pointer" }}
                  >
                    <i className="bi bi-box-arrow-left"></i>
                  </div>
                </div>
              </Col>

              <Col lg={11} xs={10} className="p-0">
                <Tab.Content>
                  <Tab.Pane eventKey="tab1">
                    <Tab1 />
                  </Tab.Pane>

                  <Tab.Pane eventKey="tab2">
                    <Tab2 />
                  </Tab.Pane>

                  <Tab.Pane eventKey="tab3">
                    <Tab3 />
                  </Tab.Pane>
                </Tab.Content>
              </Col>
            </Row>
          </Tab.Container>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
