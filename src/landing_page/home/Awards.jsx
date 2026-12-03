import React from 'react';

function Awards() {
    return (
    <div className="container my-5 py-4">
      <div className="row align-items-center">
       
        <div className="col-12 col-md-6 mb-4 mb-md-0">
          <h3 className="fw-bold mb-3">Trust with confidence</h3>

          <h3 className="font-weight-bold mb-3">Customer-first always</h3>
<p className="text-muted">
  That's why 1.8+ crore customers trust Zerodha with ~ ₹9 lakh crores of
  equity investments, making us India’s largest broker; contributing to 15% of
  daily retail exchange volumes in India.
</p>
          
          <h3 className="font-weight-bold  mb-3">No spam or gimmicks</h3>
          
          <p className="text-muted">
           No gimmicks, spam, "gamification", or annoying push notifications. 
           High quality apps that you use at your pace, the way you like. Our philosophies.
          </p>
          
          <h3 className="font-weight-bold  mb-3">The Zerodha universe</h3>
          
          <p className="text-muted">
           Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
          </p>

           <h3 className="font-weight-bold mb-3">Do better with money</h3>
          
          <p className="text-muted ">
           With initiatives like <a href="/about">Nudge</a> and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
          </p>


        </div>

        
        <div className="col-12 col-md-6 text-center">
          <img
            src="media/images/ecosystem.png"
            alt="Platform ecosystem"
            className="img-fluid"
            style={{ maxWidth: "480px", width: "100%", height: "auto" }}
          />
          <div className="d-flex flex-wrap justify-content-center gap-4 mt-3">
            <a href="/products" className="text-decoration-none fw-medium">
              Explore our products →
            </a>
            <a href="/demo" className="text-decoration-none fw-medium">
              Try demo →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Awards;