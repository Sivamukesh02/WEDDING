import React from "react";
import { FaRing, FaHeart, FaGlassCheers, FaMedal, FaBaby, FaHandHoldingHeart, FaBirthdayCake, FaGift, FaHome, FaChild } from "react-icons/fa";
import "../assets/Style/cont2.css";

import bgimage from '../assets/Image/wedbgimage.jpg';
import logo from '../assets/Image/wedlogo.png';

function Cont2(){

    const celebrations = [
        {
            icon: <FaRing />,
            title: "Engagement",
            text: "Stage, decor, food and photos arranged for a beautiful start to your journey."
        },
        {
            icon: <FaHeart />,
            title: "Marriage",
            text: "Venue, food, flowers and photography taken care of from muhurtham to the last guest."
        },
        {
            icon: <FaGlassCheers />,
            title: "Reception",
            text: "A grand evening with stage, lights, dinner and music for family and friends."
        },
        {
            icon: <FaMedal />,
            title: "Milestone Anniversary",
            text: "Celebrate 25, 50 and more years together with a warm family function."
        },
        {
            icon: <FaBaby />,
            title: "Baby Shower",
            text: "A joyful gathering with decor, sweets and games for the mother-to-be."
        },
        {
            icon: <FaHandHoldingHeart />,
            title: "Mehendi",
            text: "A colourful evening of mehendi, music and dance with decor and snacks."
        },
        {
            icon: <FaBirthdayCake />,
            title: "Birthday Parties",
            text: "Cake, decor, games and food for kids and elders, matched to your theme."
        },
        {
            icon: <FaGift />,
            title: "Surprise Visit",
            text: "Surprise your loved ones with decor, cake and photos, without any stress."
        },
        {
            icon: <FaHome />,
            title: "Housewarming",
            text: "Bless your new home with pooja arrangements, food and neat decor."
        },
        {
            icon: <FaChild />,
            title: "Naming Ceremony",
            text: "A graceful function to welcome your little one, with decor, food and photos."
        },
    ];

    return(<>

        {/* background image is fixed, so cards move over it when you scroll */}
        <section
            className="cont2"
            style={{ backgroundImage: `url(${bgimage})` }}
        >

            {/* dark transparent layer on the image */}
            <div className="cont2-overlay"></div>

            {/* heading with logo + one line content */}
            <div className="cont2-top">
                <h2 className="cont2-heading" data-aos="fade-down">
                    <img src={logo} alt="VK Fest Hub logo" className="cont2-logo" />
                    <span className="cont2-plain">Our Family</span>
                    <span className="cont2-box">Celebrations</span>
                </h2>
                <p className="cont2-line" data-aos="fade-up" data-aos-delay="100">
                    From engagement to birthdays, we plan every family function with care.
                </p>
            </div>

            <div className="cont2-list">
                {celebrations.map((item, index) => (
                    <div
                        className="cont2-item"
                        key={index}
                        data-aos="fade-up"
                        data-aos-delay={(index % 5) * 100}
                    >
                        <div className={index % 2 === 0 ? "family-card card-light" : "family-card card-dark"}>
                            <div className="family-icon">{item.icon}</div>
                            <h3 className="family-title">{item.title}</h3>
                            <p className="family-text">{item.text}</p>
                        </div>
                    </div>
                ))}
            </div>

        </section>

    </>);
}
export default Cont2;