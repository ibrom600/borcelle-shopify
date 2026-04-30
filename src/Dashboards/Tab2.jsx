import React, { useEffect, useState } from "react";
import { useApp } from "../context/Context";
import { Container } from "react-bootstrap";
import Loading from "../Public-Components/Loading";
import Orders from "./Orders";

const Tab2 = () => {
  const { fetchOrder, F_order, cancelOrder, loading3 } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrder()
      .then((res) => {
        setOrders(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const cancel = (id) => {
    cancelOrder(id);
  };
  if (loading3) {
    return <Loading />;
  }

  return (
    <Container className="mt-4">
      <h2 className="orders-title">My Orders :{F_order.length}</h2>

      <div className="orders-list">
        {F_order.map((order) => (
          <Orders
            id={order.id}
            status={order.status}
            total={order.total}
            discount={order.discount}
            payment_type={order.payment_type}
            payment_status={order.payment_status}
          />
          // <div className="order-card" key={order.id}>

          //   <div className="order-header">
          //     <span className="order-id">Order #{order.id}</span>
          //     <span className={`order-status ${order.status.toLowerCase()}`}>
          //       {order.status}
          //     </span>
          //   </div>

          //   <div className="order-info">
          //     <div>
          //       <label>Total</label>
          //       <p>{order.total}$</p>
          //     </div>

          //     <div>
          //       <label>Discount</label>
          //       <p>{order.discount}$</p>
          //     </div>

          //     <div>
          //       <label>Payment Type</label>
          //       <p>{order.payment_type}</p>
          //     </div>

          //     <div>
          //       <label>Payment Status</label>
          //       <p>{order.payment_status}</p>
          //     </div>
          //   </div>
          //   <div className='d-flex justify-content-between gap-3'>
          //       <button className="order-btn"
          //       onClick={() => {
          //         setSelectedOrder(order);
          //         setShowModal(true);
          //       }}
          //       >
          //           View Details
          //       </button>
          //       {order.status === "PENDING" && (
          //       <button className="cancel-btn" onClick={() => cancel(order.id)}>
          //           <i className="bi bi-x-lg"></i> Cancel
          //       </button>
          //       )}

          //   </div>

          // </div>
        ))}
      </div>
    </Container>
  );
};

export default Tab2;
