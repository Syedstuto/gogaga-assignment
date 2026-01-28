import React from "react";
import { CiFilter } from "react-icons/ci";
import { IoLocationSharp } from "react-icons/io5";
import { CiBellOn } from "react-icons/ci";
import { RxAvatar } from "react-icons/rx";
import "./index.css";

const TopHeader = () => {
  return (
    <header className="top-header">
      <div className="header-left">
        <img src="/Assets/logo-JPEG.avif" className="header-logo" alt="logo" />
        
        <span className="menu-icon">☰</span>
      </div>

      <div className="header-right">
        <div className="icon">
          <CiFilter className="filter" />
          <span className="badges green">520</span>
        </div>

        <div className="icon">
            <IoLocationSharp className="location"/>
            <span className="badges location-bg">1</span>
        </div>

        <div className="icon">
          <CiBellOn className="bell"/>
          <span className="badges bell-bg">15</span>
        </div>

        <div className="user">
          <RxAvatar />
          <h1 className="username">Girish Kumar</h1>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;