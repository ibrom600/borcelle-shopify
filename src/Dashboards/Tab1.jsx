import React, { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import CountUp from "react-countup";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const DashboardPro = () => {
  const revenue = [
    { month: "Jan", value: 12000 },
    { month: "Feb", value: 15000 },
    { month: "Mar", value: 18000 },
    { month: "Apr", value: 14000 },
    { month: "May", value: 20000 },
    { month: "Jun", value: 24000 },
  ];

  const orders = [
    { day: "Mon", value: 120 },
    { day: "Tue", value: 98 },
    { day: "Wed", value: 140 },
    { day: "Thu", value: 110 },
    { day: "Fri", value: 160 },
    { day: "Sat", value: 90 },
    { day: "Sun", value: 70 },
  ];

  const [n, setN] = useState(2000);

  return (
    <div className="pro-dashboard">
      {/* Header */}
      <div className="pro-header">
        <h2 className="fw-bold">Dashboard Overview</h2>
        <p className="text-muted">Insights about your store performance</p>
      </div>

      <Row className="g-4 p-0">
        {/* Cards */}
        <Col lg={3} md={6}>
          <div className="pro-card">
            <div className="pro-label">Total Revenue</div>
            <div className="pro-value">
              $
              <CountUp
                start={0}
                end={12000}
                duration={2}
                step={5}
                separator=","
              />
            </div>
            <div className="pro-sub">+12% this month</div>
          </div>
        </Col>

        <Col lg={3} md={6}>
          <div className="pro-card">
            <div className="pro-label">Orders</div>
            <div className="pro-value">
              <CountUp
                start={0}
                end={1240}
                duration={2}
                step={5}
                separator=","
              />
            </div>
            <div className="pro-sub">+5% this month</div>
          </div>
        </Col>

        <Col lg={3} md={6}>
          <div className="pro-card">
            <div className="pro-label">Customers</div>
            <div className="pro-value">
              <CountUp
                start={0}
                end={320}
                duration={2}
                step={5}
                separator=","
              />
            </div>
            <div className="pro-sub">+18% this month</div>
          </div>
        </Col>

        <Col lg={3} md={6}>
          <div className="pro-card">
            <div className="pro-label">Refunds</div>
            <div className="pro-value">
              <CountUp start={0} end={32} duration={2} step={5} separator="," />
            </div>
            <div className="pro-sub text-danger">-4% this month</div>
          </div>
        </Col>

        {/* Revenue Chart */}
        <Col lg={8}>
          <div className="pro-chart">
            <h5 className="fw-bold mb-3">Revenue Growth</h5>

            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#fd4c72"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>

        {/* Orders Chart */}
        <Col lg={4}>
          <div className="pro-chart">
            <h5 className="fw-bold mb-3">Orders This Week</h5>

            <div style={{ width: "100%", height: "300px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={orders}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#fd4c72" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPro;
