import React from "react";

const Subsicribe = () => {
  return (
    <div className="flx2">
      <h4>Subscribe on our newsletter</h4>
      <p>
        Get daily news on upcoming offers from many suppliers all over the world
      </p>
      <div className="d-flex justify-content-center gap-3">
        <div>
          <input type="email" className="form-control" placeholder="Email" />
        </div>
        <button className="btn3">Subscribe</button>
      </div>
    </div>
  );
};

export default Subsicribe;
