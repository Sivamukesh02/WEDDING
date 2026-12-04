import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaFemale, FaMale, FaArrowRight, FaUserPlus, FaSearch, FaHandshake, FaClipboardList, FaStore, FaGlassCheers } from "react-icons/fa";
import "../assets/Style/cont3.css";

import aboutimage from '../assets/Image/wedabout.jpg';
import logo from '../assets/Image/wedlogo.png';

function Cont3(){

    const [lookingFor, setLookingFor] = useState("Bride");

    // form values
    const [formData, setFormData] = useState({
        ageFrom: "",
        ageTo: "",
        language: "",
        community: "",
        location: ""
    });

    // runs when any select is changed
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // age list 18 to 60
    const ages = Array.from({ length: 43 }, (_, i) => i + 18);

    // options - change these lists as you like
    const languages = ["Tamil", "Telugu", "Malayalam", "Kannada", "Hindi", "English", "Urdu", "Marathi"];
    const communities = ["Hindu", "Muslim", "Christian", "Jain", "Sikh", "Other"];
    const locations = ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana", "Maharashtra", "Gujarat", "Delhi", "West Bengal", "Other"];

    // 6 cards of How it works - change the icon, heading and content here
    const steps = [
        {
            icon: <FaUserPlus />,
            title: "Create Your Profile",
            text: "Sign up as a user and fill in your details, family background and preferences. A complete profile helps the right families find you and makes every next step easier."
        },
        {
            icon: <FaSearch />,
            title: "Find Your Match",
            text: "Use simple filters like age, mother tongue, community and location to explore profiles. Shortlist the ones you like and take your time to decide."
        },
        {
            icon: <FaHandshake />,
            title: "Direct Family Meeting",
            text: "Once both families are comfortable, connect directly and plan a meeting. Every conversation stays open, respectful and personal."
        },
        {
            icon: <FaClipboardList />,
            title: "Customize Wedding Packages",
            text: "Choose what you need from food, sweets, photography, venue and decor. Mix and match services to build a package that fits your budget and your style."
        },
        {
            icon: <FaStore />,
            title: "Book Trusted Vendors",
            text: "Browse vendor portfolios, compare services and send inquiries in one place. Confirm your bookings easily and keep every wedding detail organised."
        },
        {
            icon: <FaGlassCheers />,
            title: "Celebrate Stress Free",
            text: "Leave the planning to us and enjoy every moment with your loved ones. From the first ritual to the last guest, everything is taken care of."
        },
    ];

    return(<>

        {/* ===== FIND YOUR LIFE PARTNER ===== */}
        <section className="cont3">

            {/* left - about image */}
            <div className="cont3-image-box" data-aos="fade-right">
                <img src={aboutimage} alt="about us" className="cont3-image" />
            </div>

            {/* right - maroon content */}
            <div className="cont3-panel" data-aos="fade-left">

                <h2 className="cont3-heading">
                    Find Your <span className="heading-gold">Life Partner</span>
                </h2>

                <p className="cont3-text">
                    Tell us what you are looking for and explore profiles that match your family's choices.
                    Take the first step towards a happy married life.
                </p>

                {/* bride / groom buttons */}
                <div className="gender-buttons">
                    <button
                        className={lookingFor === "Bride" ? "gender-btn gender-active" : "gender-btn"}
                        onClick={() => setLookingFor("Bride")}
                    >
                        <FaFemale />
                        Looking for a Bride
                    </button>
                    <button
                        className={lookingFor === "Groom" ? "gender-btn gender-active" : "gender-btn"}
                        onClick={() => setLookingFor("Groom")}
                    >
                        <FaMale />
                        Looking for a Groom
                    </button>
                </div>

                {/* form */}
                <div className="cont3-form">

                    <div className="form-box">
                        <label className="form-label">Age From</label>
                        <select className="form-select" name="ageFrom" value={formData.ageFrom} onChange={handleChange}>
                            <option value="">Select</option>
                            {ages.map((age) => (
                                <option key={age} value={age}>{age}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-box">
                        <label className="form-label">Age To</label>
                        <select className="form-select" name="ageTo" value={formData.ageTo} onChange={handleChange}>
                            <option value="">Select</option>
                            {ages.map((age) => (
                                <option key={age} value={age}>{age}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-box">
                        <label className="form-label">Mother Tongue</label>
                        <select className="form-select" name="language" value={formData.language} onChange={handleChange}>
                            <option value="">Select</option>
                            {languages.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-box">
                        <label className="form-label">Community / Caste</label>
                        <select className="form-select" name="community" value={formData.community} onChange={handleChange}>
                            <option value="">Select</option>
                            {communities.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-box form-full">
                        <label className="form-label">Location / State</label>
                        <select className="form-select" name="location" value={formData.location} onChange={handleChange}>
                            <option value="">Select</option>
                            {locations.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                </div>

                {/* link to matrimony page (change the path to your page) */}
                <NavLink to="/matrimony" className="visit-link">
                    <span>Visit your matrimony page</span>
                    <span className="visit-arrow"><FaArrowRight /></span>
                </NavLink>

            </div>
        </section>


        {/* ===== HOW VK FEST HUB WORKS ===== */}
        <section className="works">

            <h2 className="works-heading" data-aos="fade-down">
                <img src={logo} alt="VK Fest Hub logo" className="works-logo" />
                <span className="works-plain">How</span>
                <span className="works-box">VK Fest Hub</span>
                <span className="works-plain">Works</span>
            </h2>

            {/* 6 cards - one below another */}
            <div className="works-list">
                {steps.map((item, index) => (
                    <div className="works-item" key={index} data-aos="fade-up">
                        <div className={index % 2 === 0 ? "works-card works-dark" : "works-card works-light"}>

                            {/* left - icon and heading */}
                            <div className="works-left">
                                <div className="works-icon">{item.icon}</div>
                                <h3 className="works-title">{item.title}</h3>
                            </div>

                            {/* line */}
                            <div className="works-divider"></div>

                            {/* right - content */}
                            <p className="works-text">{item.text}</p>

                        </div>
                    </div>
                ))}
            </div>

        </section>

    </>);
}
export default Cont3;