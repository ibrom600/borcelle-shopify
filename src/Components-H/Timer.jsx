import React, { useEffect, useState } from "react";

const Timer = () => {
  const [sec, setSec] = useState(56);
  const [min, setMin] = useState(34);

  useEffect(() => {
    setTimeout(() => {
      setSec((prev) => (prev === 0 ? 60 : prev - 1));
    }, 1000);
  }, [sec]);

  return (
    <div className="timer brdr back-W" data-aos="fade-right">
      <h4>Deals and offers</h4>
      <p>Hygiene equipments</p>
      <div className="d-flex gap-2">
        <div className="time">
          <div>04</div>
          <div>Days</div>
        </div>
        <div className="time">
          <div>13</div>
          <div>Hours</div>
        </div>
        <div className="time">
          <div>34</div>
          <div>Min</div>
        </div>
        <div className="time">
          <div>{sec}</div>
          <div>Sec</div>
        </div>
      </div>
    </div>
  );
};

export default Timer;
