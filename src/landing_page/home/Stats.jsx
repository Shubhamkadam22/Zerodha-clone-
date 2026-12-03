import React from 'react';

function Stats() {
    return (
        <div className="container my-3 py-2 bg-light rounded">
      <div className="row align-items-center g-3">
        {/* Column 1: Small Image */}
        <div className="col-12 col-md-4 text-center">
          <img
            src="media/images/kc-logo-landing.svg"
            alt="Feature icon"
            className="img-fluid"
            style={{ maxHeight: "70px", width: "auto" }}
          />
        </div>

        {/* Column 2 */}
        <div className="col-12 col-md-4">
          <h6 className="fw-bold mb-1">Fast execution</h6>
          <p className="text-muted small mb-0">
            Need more? Build your own trading and investing experience with Kite Connect, simple HTTP APIs to place orders, stream market data, manage your account, and more. Explore 
          </p>
        </div>

        {/* Column 3 */}
        <div className="col-12 col-md-4">
           <img
            src="media/images/kc-banner-image.svg"
            alt="Feature icon"
            className="img-fluid"
            style={{ maxHeight: "70px", width: "auto" }}
          />
        </div>
      </div>
    </div>
    );
}

export default Stats;