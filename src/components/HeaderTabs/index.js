import React from "react";

import "./index.css";

function HeaderTabs() {
  return (
    <div className="header-tabs">
      <button className="tab active">Indian Holidays</button>
      <button className="tab">International Holidays</button>
    </div>
  );
};

export default HeaderTabs;