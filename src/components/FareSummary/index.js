import React from "react";
import "./index.css";

function FareSummary () {
  return (
    <div className="fare-summary">
      <div>
        <strong>Departure . Air India</strong>
        <p>11:30 → 18:55  <span className="money">₹105,300.00</span></p>
      </div>

      <div>
        <strong>Return . Air India</strong>
        <p>00:50 → 01:55  <span className="money">₹105,300.00</span></p>
      </div>

      <div className="total-fare">
        <p>for 2 adult, 2 children</p>
        <p>Total Round Fare <span className="last-money">₹210,600.00</span></p>
        
      </div>
    </div>
  );
};

export default FareSummary;