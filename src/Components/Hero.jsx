import React from "react";
import { FaUser, FaStore, FaRegHeart, FaGift, FaGlassCheers } from "react-icons/fa";
import "../assets/Style/hero.css";

import heroimage1 from '../assets/Image/wedhero.png';
import heroimage2 from '../assets/Image/wedhero..png';
import heroimage3 from '../assets/Image/wedhero3.avif';


function Hero(){
    return(<>

        <section className="hero">

            <img
                src={heroimage3}
                alt=""
                className="hero-bg"
            />

            {/* maroon transparent layer on the background image */}
            <div className="hero-overlay"></div>

            {/* full arch image - laptop and big screens */}
            <img
                src={heroimage1}
                alt="wedding flower arch"
                className="hero-arch"
                data-aos="fade-in"
            />

            {/* top view arch image - small screens (below 800px) */}
            <img
                src={heroimage2}
                alt="wedding flower arch top"
                className="hero-arch-small"
                data-aos="fade-in"
            />

            {/* content in the center */}
            <div className="hero-content">

                <h4 className="hero-small" data-aos="fade-up">
                    Matrimony & Wedding Services
                </h4>

                <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
                    Find Your Life Partner<br />
                    Plan Your Dream Wedding
                </h1>

                {/* 3 points */}
                <div className="hero-points">
                    <p className="hero-point" data-aos="fade-up" data-aos-delay="200">
                        <FaRegHeart className="point-icon" />
                        <span>Register & Find your Life Partner.</span>
                    </p>
                    <p className="hero-point" data-aos="fade-up" data-aos-delay="300">
                        <FaGift className="point-icon" />
                        <span>Customize your Wedding Packages (Food, Sweets, Photo, Venue etc).</span>
                    </p>
                    <p className="hero-point" data-aos="fade-up" data-aos-delay="400">
                        <FaGlassCheers className="point-icon" />
                        <span>Celebrate Stress-Free!</span>
                    </p>
                </div>

                {/* 2 buttons */}
                <div className="hero-buttons" data-aos="fade-up" data-aos-delay="500">
                    <button className="hero-btn user-login-btn">
                        <FaUser className="hero-btn-icon" />
                        User Login
                    </button>
                    <button className="hero-btn vendor-login-btn">
                        <FaStore className="hero-btn-icon" />
                        Vendor Login
                    </button>
                </div>

            </div>

        </section>

    </>);
}
export default Hero;