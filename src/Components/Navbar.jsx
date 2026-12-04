import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import { FaSearch, FaUser, FaStore, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import "../assets/Style/navbar.css";
import logo from '../assets/Image/wedlogo.png';
import herocardimage1 from '../assets/Image/wedherocard.avif';

function Navbar(){
    // true = login portal page is open
    const [showPortal, setShowPortal] = useState(false);

    useEffect(() => {
        if (showPortal) {
            document.body.style.overflow = "hidden";
            AOS.refreshHard();
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [showPortal]);

    return(<>

        {/* ===== NAVBAR ===== */}
        <nav className="navbar">

            {/* logo + name */}
            <NavLink to="/" className="logo-box" data-aos="fade-down">
                <img src={logo} alt="VK Fest Hub logo" className="logo-img" />
                <h2 className="logo-name">VK Fest Hub</h2>
            </NavLink>

            {/* search bar */}
            <div className="search-box" data-aos="fade-down" data-aos-delay="100">
                <FaSearch className="search-icon" />
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search for matrimony and wed services"
                />
            </div>

            <button
                className="login-btn"
                data-aos="fade-down"
                data-aos-delay="200"
                onClick={() => setShowPortal(true)}
            >
                Log in / Sign up
            </button>
        </nav>

        {/* ===== LOGIN PORTAL PAGE ===== */}
        {showPortal && (
            <div className="portal">

                <div className="portal-top">
                    <div className="logo-box">
                        <img src={logo} alt="VK Fest Hub logo" className="logo-img" />
                        <h2 className="logo-name">VK Fest Hub</h2>
                    </div>
                    <button className="login-btn" onClick={() => setShowPortal(false)}>
                        <FaArrowLeft className="btn-icon" />
                        Go Back
                    </button>
                </div>

                <div className="portal-body">
                    <h2 className="portal-heading" data-aos="fade-down">
                        Choose Your Login Portal
                    </h2>

                    <div className="portal-cards">

                        {/* user card */}
                        <div className="portal-card" data-aos="fade-up">
                            <img src={herocardimage1} alt="" className="card-bg" />
                            <div className="card-content">
                                <span className="card-badge user-badge">Brides, Grooms & Families</span>
                                <div className="card-icon user-icon">
                                    <FaUser />
                                </div>
                                <h3 className="card-title">User Login</h3>
                                <p className="card-text">
                                    Create your profile, meet verified matches and book wedding services in one place.
                                </p>
                                <button className="card-btn user-btn">
                                    Login as User
                                    <FaArrowRight className="btn-icon" />
                                </button>
                            </div>
                        </div>

                        {/* vendor card */}
                        <div className="portal-card" data-aos="fade-up" data-aos-delay="150">
                            <img src={herocardimage1} alt="" className="card-bg" />
                            <div className="card-content">
                                <span className="card-badge vendor-badge">Wedding Service Providers</span>
                                <div className="card-icon vendor-icon">
                                    <FaStore />
                                </div>
                                <h3 className="card-title">Vendor Login</h3>
                                <p className="card-text">
                                    List your services, show your best work and manage all your wedding bookings easily.
                                </p>
                                <button className="card-btn vendor-btn">
                                    Login as Vendor
                                    <FaArrowRight className="btn-icon" />
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        )}

    </>);
}
export default Navbar;