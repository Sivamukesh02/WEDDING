import React from "react";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaYoutube, FaAngleRight } from "react-icons/fa";
import "../assets/Style/footer.css";
import logo from '../assets/Image/wedlogo.png';

function Footer(){

    // goes to the top of the page (navbar login button is there)
    const goToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return(<>

        <footer className="footer">
            <div className="footer-grid">

                {/* column 1 - logo, slogan, content, social icons */}
                <div className="footer-col" data-aos="fade-up">
                    <div className="footer-logo-box">
                        <img src={logo} alt="VK Fest Hub logo" className="footer-logo" />
                        <h2 className="footer-brand">VK Fest Hub</h2>
                    </div>
                    <h4 className="footer-slogan">Where Hearts Meet, Weddings Begin.</h4>
                    <p className="footer-text">
                        Find your life partner and plan every part of your wedding
                        like food, sweets, photo and venue with trusted vendors,
                        all in one place.
                    </p>
                    <div className="footer-social">
                        <a href="#" className="social-icon"><FaInstagram /></a>
                        <a href="#" className="social-icon"><FaFacebookF /></a>
                        <a href="#" className="social-icon"><FaWhatsapp /></a>
                        <a href="#" className="social-icon"><FaYoutube /></a>
                    </div>
                </div>

                {/* column 2 - services */}
                <div className="footer-col" data-aos="fade-up" data-aos-delay="100">
                    <h3 className="footer-heading">Services</h3>
                    <ul className="footer-list">
                        <li className="footer-item"><FaAngleRight className="item-icon" />Matrimony Profiles</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Wedding Venues</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Wedding Catering</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Sweets &amp; Snacks</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Photo &amp; Video</li>
                        <li className="footer-item view-all" onClick={goToTop}>
                            <FaAngleRight className="item-icon" />View All Services
                        </li>
                    </ul>
                </div>

                {/* column 3 - quick links */}
                <div className="footer-col" data-aos="fade-up" data-aos-delay="200">
                    <h3 className="footer-heading">Quick Links</h3>
                    <ul className="footer-list">
                        <li className="footer-item"><FaAngleRight className="item-icon" />Home</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Find a Match</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Wedding Packages</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Photo Gallery</li>
                    </ul>
                </div>

                {/* column 4 - company and help */}
                <div className="footer-col" data-aos="fade-up" data-aos-delay="300">
                    <h3 className="footer-heading">Company &amp; Help</h3>
                    <ul className="footer-list">
                        <li className="footer-item"><FaAngleRight className="item-icon" />Register as Vendor</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />About Us</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />Customer Support</li>
                        <li className="footer-item"><FaAngleRight className="item-icon" />FAQ's</li>
                    </ul>
                </div>

            </div>

            {/* copyright - last line */}
            <div className="footer-bottom">
                <p className="footer-copy">
                    &copy; {new Date().getFullYear()} VK Fest Hub. All rights reserved.
                </p>
            </div>

        </footer>

    </>);
}
export default Footer;