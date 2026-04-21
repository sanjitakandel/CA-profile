import React from "react";
import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import { IoPeople } from "react-icons/io5";
import { IoCallSharp } from "react-icons/io5";
import { GiSkills } from "react-icons/gi";
import "./Navbar.css";
function Navbar() {
  return (
    <>
      <nav className="Nav-container">
        <FaHome
          style={{ fontSize: "0.8rem", color: "white", marginTop: "0.65rem" }}
        />
        <Link to="/">Home</Link>
        <IoPeople
          style={{ fontSize: "0.8rem", color: "white", marginTop: "0.65rem" }}
        />
        <Link to="/about">About Me</Link>
        <IoCallSharp
          style={{ fontSize: "0.8rem", color: "white", marginTop: "0.65rem" }}
        />
        <Link to="/contact">Contact</Link>
        <GiSkills
          style={{ fontSize: "0.8rem", color: "white", marginTop: "0.65rem" }}
        />
        <Link to="/skills">Skills</Link>
      </nav>
    </>
  );
}

export default Navbar;
