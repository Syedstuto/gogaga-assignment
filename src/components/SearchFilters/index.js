import React from "react";
import { IoSearchOutline } from "react-icons/io5";
import "./index.css";

function SearchFilters () {
  return (
    <div className="search-filters">
      <input placeholder="Destination City" />
      <input type="date" />
      <select>
        <option>2 Adults, 2 Children</option>
      </select>

      <div className="hotel-stars">
        <span>3★</span>
        <span>4★</span>
        <span className="active">5★</span>
      </div>

      <div className="checkbox">
      <label>Add Lunch</label>
        <input type="checkbox" checked/>
  
      <label>Add Dinner </label>
        <input type="checkbox" /> 
     
      </div>


      <button className="search-btn"><IoSearchOutline /></button>
    </div>
  );
};

export default SearchFilters;