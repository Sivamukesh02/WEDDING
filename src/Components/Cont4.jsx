import React from "react";
import { NavLink } from "react-router-dom";
import { FaArrowRight, FaPhoneAlt, FaCheckCircle } from "react-icons/fa";
import "../assets/Style/cont4.css";

import vendorimage from '../assets/Image/wedvendor.jpg';

function Cont4(){
    return(<>

        <section className="cont4">

            {/* left - maroon content, touches the left screen edge */}
            <div className="cont4-panel" data-aos="fade-right">

                <h2 className="cont4-heading">
                    Grow Your Business With <span className="heading-gold">VK Fest Hub</span>
                </h2>

                <p className="cont4-text">
                    Join as a wedding vendor and show your work to couples and families
                    who are planning their big day. Get inquiries, confirm bookings and
                    manage everything from one place.
                </p>

                {/* 3 points in one line */}
                <ul className="cont4-points">
                    <li className="cont4-point">
                        <FaCheckCircle className="point-check" />
                        Showcase your portfolio
                    </li>
                    <li className="cont4-point">
                        <FaCheckCircle className="point-check" />
                        Get direct inquiries
                    </li>
                    <li className="cont4-point">
                        <FaCheckCircle className="point-check" />
                        Confirm bookings easily
                    </li>
                </ul>

                {/* register button and call number */}
                <div className="cont4-actions">

                    <NavLink to="/vendor" className="register-btn">
                        <span>Register as Vendor</span>
                        <span className="register-arrow"><FaArrowRight /></span>
                    </NavLink>

                    {/* change the number */}
                    <a href="tel:+919876543210" className="call-box">
                        <span className="call-icon"><FaPhoneAlt /></span>
                        <span className="call-text">
                            Call Now: <span className="call-number">+91 98765 43210</span>
                        </span>
                    </a>

                </div>

            </div>

            {/* right - image, touches the right screen edge */}
            <div className="cont4-image-box" data-aos="fade-left">
                <img src={vendorimage} alt="wedding vendors" className="cont4-image" />
            </div>

        </section>

    </>);
}
export default Cont4;