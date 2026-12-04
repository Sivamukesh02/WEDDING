import React, { useState } from "react";
import { FaChevronDown, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "../assets/Style/cont5.css";

import logo from '../assets/Image/wedlogo.png';

function Cont5(){

    const [openIndex, setOpenIndex] = useState(null);

    const handleClick = (index) => {
        if (openIndex === index) {
            setOpenIndex(null);
        } else {
            setOpenIndex(index);
        }
    };

    const faqs = [
        {
            question: "How do I register on VK Fest Hub?",
            answer: "Click on Log in / Sign up at the top, choose User Login and fill in your details. Once your profile is ready, you can start exploring matches and wedding services."
        },
        {
            question: "How can I find a suitable match?",
            answer: "Go to the Find Your Life Partner section, choose Bride or Groom and select age, mother tongue, community and location. You will see profiles that match your choices."
        },
        {
            question: "Can I customize my wedding package?",
            answer: "Yes. You can choose services like food, sweets, photography, venue and decor, and combine them into a package that suits your budget and your style."
        },
        {
            question: "How do I register as a vendor?",
            answer: "Click on Log in / Sign up, choose Vendor Login and register with your business details. After that you can add your services and portfolio and start receiving inquiries."
        },
        {
            question: "How do I choose the right vendor?",
            answer: "Every vendor shows their services and past work in their portfolio, so you can compare and choose with confidence. You can also contact our support team for any help."
        },
        {
            question: "How can I contact customer support?",
            answer: "You can call us or send an email using the contact details below. Our team will be happy to help you with any questions about matches, packages or bookings."
        },
    ];

    return(<>

        <section className="cont5">

            {/* heading with logo */}
            <h2 className="cont5-heading" data-aos="fade-down">
                <img src={logo} alt="VK Fest Hub logo" className="cont5-logo" />
                <span className="cont5-plain">Frequently Asked</span>
                <span className="cont5-box">Questions</span>
            </h2>

            {/* 6 questions */}
            <div className="faq-list">
                {faqs.map((item, index) => (
                    <div className="faq-wrap" key={index} data-aos="fade-up">
                        <div className="faq-item">

                            {/* question */}
                            <button className="faq-question" onClick={() => handleClick(index)}>
                                <span className="faq-text">{item.question}</span>
                                <span className={openIndex === index ? "faq-arrow faq-arrow-open" : "faq-arrow"}>
                                    <FaChevronDown />
                                </span>
                            </button>

                            {/* answer - shows only when the question is clicked */}
                            {openIndex === index && (
                                <div className="faq-answer">
                                    <p className="faq-answer-text">{item.answer}</p>
                                </div>
                            )}

                        </div>
                    </div>
                ))}
            </div>

            {/* phone and email */}
            <div className="contact-bar" data-aos="fade-up">

                <a href="tel:+919876543210" className="contact-item">
                    <span className="contact-icon"><FaPhoneAlt /></span>
                    <span className="contact-text">+91 98765 43210</span>
                </a>

                <div className="contact-line"></div>

                <a href="mailto:vkadmin123@gmail.com" className="contact-item">
                    <span className="contact-icon"><FaEnvelope /></span>
                    <span className="contact-text">vkadmin123@gmail.com</span>
                </a>

            </div>

        </section>

    </>);
}
export default Cont5;