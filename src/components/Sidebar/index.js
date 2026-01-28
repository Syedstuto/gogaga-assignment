import React, { useState } from 'react';
import './index.css';

// Importing Icons from react-icons (FontAwesome and Material Design)
import { 
  FaHome, FaFilter, FaMapMarkerAlt, FaCloud, FaTicketAlt, 
  FaCalculator, FaChartBar, FaHeadset, FaCog, FaCodeBranch, 
  FaIdBadge, FaWarehouse, FaUsers, FaStore, FaBuilding, 
  FaChevronRight, FaChevronDown 
} from 'react-icons/fa';

const Sidebar = () => {
  // State to track which menu items are expanded
  const [expanded, setExpanded] = useState({ leads: true });

  const toggleMenu = (key) => {
    setExpanded((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  return (
    <div className="sidebar">
      {/* --- MENU SECTION --- */}
      <div className="section-label">MENU</div>
      
      <MenuItem 
        icon={<FaHome />} 
        label="Dashboard" 
        active={true} // Highlighting Dashboard for demo
      />

      {/* Leads - Example of a Dropdown */}
      <MenuItem 
        icon={<FaFilter />} 
        label="Leads" 
        rightIcon={expanded.leads ? <FaChevronDown size={12} /> : <FaChevronRight size={12} />}
        onClick={() => toggleMenu('leads')}
      />
      
      {/* Submenu for Leads */}
      {expanded.leads && (
        <div className="submenu">
          <MenuItem 
            icon={<FaFilter />} 
            label="Leads" 
            badge="30434"
            isSubItem={true}
          />
        </div>
      )}

      <MenuItem icon={<FaMapMarkerAlt />} label="Itineraries" rightIcon={<FaChevronRight size={12} />} />
      <MenuItem icon={<FaCloud />} label="Google Reviews" />
      <MenuItem icon={<FaTicketAlt />} label="Vouchers" rightIcon={<FaChevronRight size={12} />} />
      <MenuItem icon={<FaCalculator />} label="Accounts" rightIcon={<FaChevronRight size={12} />} />
      <MenuItem icon={<FaChartBar />} label="Reports" rightIcon={<FaChevronRight size={12} />} />
      <MenuItem icon={<FaHeadset />} label="Customer Support" />

      {/* --- USER CONTROL SECTION --- */}
      <div className="section-label">USER CONTROL</div>
      
      <MenuItem icon={<FaCog />} label="User Settings" rightIcon={<FaChevronRight size={12} />} />
      <MenuItem icon={<FaCodeBranch />} label="Masters Settings" rightIcon={<FaChevronRight size={12} />} />
      <MenuItem icon={<FaIdBadge />} label="HRM" rightIcon={<FaChevronRight size={12} />} />
      <MenuItem icon={<FaWarehouse />} label="Assets Management" rightIcon={<FaChevronRight size={12} />} />

      {/* --- PARTICIPANTS SECTION --- */}
      <div className="section-label">PARTICIPANTS</div>
      
      <MenuItem icon={<FaUsers />} label="Itinerary Customers" />
      <MenuItem icon={<FaStore />} label="Partners" />
      <MenuItem icon={<FaBuilding />} label="Suppliers" rightIcon={<FaChevronRight size={12} />} />

      {/* --- MISCELLANEOUS SECTION --- */}
      <div className="section-label">MISCELLANEOUS</div>
    </div>
  );
};

// Reusable Component for individual Menu Items
const MenuItem = ({ icon, label, rightIcon, badge, onClick, active, isSubItem }) => {
  return (
    <div 
      className={`menu-item ${active ? 'active' : ''} ${isSubItem ? 'sub-item' : ''}`} 
      onClick={onClick}
    >
      <div className="menu-left">
        <span className="icon-left">{icon}</span>
        <span className="label-text">{label}</span>
      </div>
      
      <div className="menu-right">
        {/* If there is a badge, show it */}
        {badge && <span className="badge">{badge}</span>}
        
        {/* If there is a right icon (like an arrow), show it */}
        {rightIcon && <span className="icon-right">{rightIcon}</span>}
      </div>
    </div>
  );
};

export default Sidebar;















/* import React from "react";

import "./index.css";

function Sidebar() {
  return (
    <aside className="sidebar">

      <nav>
        <h1>Menu</h1>
        <ul>
        
          <li className="active">Dashboard</li>
          <li>Leads</li>
          <li>Itineraries</li>
          <li>Google Reviews</li>
          <li>Vouchers</li>
          <li>Accounts</li>
          <li>Reports</li>
          <li>Customer Support</li>
        </ul>

        <h1>User Control</h1>
        <ul>
          <li>User Settings</li>
          <li>Masters Settings</li>
          <li>HRM</li>
          <li>Assets Management</li>
        </ul>

        <h1>Participants</h1>
        <ul>
          <li>Itinerary Customers</li>
          <li>Partners</li>
          <li>Suppliers</li>
        </ul>

        <h1>Miscellaneous</h1>
      </nav>
    </aside>
  );
};

export default Sidebar; */