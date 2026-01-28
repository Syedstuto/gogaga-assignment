import React from "react";
import "./index.css";

function PackageTabs () {
  return (
    <div className="package-tabs">
      <button className="tab active">Package with Flights</button>
      <button className="tab">Package without Flights</button>
    </div>
  );
};

export default PackageTabs;