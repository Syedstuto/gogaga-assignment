import React from "react";
import { BiTransferAlt } from "react-icons/bi";
import "./index.css";

function RouteInfo () {
  return (
    <div className="route-info">
      <div>
        <strong>From</strong>
        <p>Rajiv Gandhi International Airport (HYD), Hyderabad, India </p>
      </div>
    
      <div>
        <strong>Departure Date</strong>
        <p>Tue, Mar 12, 2025</p>
        
      </div>
      <div>
          <button className="transfer-btn"><BiTransferAlt /></button>
          </div>
      <div>
        <strong>To</strong>
        <p>Mopa Airport India (GOX), Goa, India</p>
      </div>

      <div>
        <strong>Return Date</strong>
        <p>Sun, Mar 17, 2025</p>
      </div>
    </div>
  );
};

export default RouteInfo;