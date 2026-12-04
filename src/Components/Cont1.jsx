import React from "react";
import "../assets/Style/cont1.css";

import logo from '../assets/Image/wedlogo.png';

import img1 from '../assets/Image/wedbouquet.jpg';
import img2 from '../assets/Image/wedflowerdec.png';
import img3 from '../assets/Image/wedbirthday.png';
import img4 from '../assets/Image/wedbridal.jpg';
import img5 from '../assets/Image/weddance.jpg';
import img6 from '../assets/Image/weddj.png';
import img7 from '../assets/Image/wedsweet.png';
import img8 from '../assets/Image/wedflowergarland.png';
import img9 from '../assets/Image/wedfurniture.png';
import img10 from '../assets/Image/wedgroom.jpg';
import img12 from '../assets/Image/wedplasticgarland.png';
import img13 from '../assets/Image/wedtailaring.jpg';
import img14 from '../assets/Image/wedcar.jpg';
import img15 from '../assets/Image/wedmehendi.jpg';
import img16 from '../assets/Image/wedhotel.jpg';
import img17 from '../assets/Image/wedphotos.jpg';
import img18 from '../assets/Image/wedtoys.jpg';
import img19 from '../assets/Image/wedcatering.jpg';
import img20 from '../assets/Image/wedstage.jpg';
import img11 from '../assets/Image/wedinvitation.jpg';

function Cont1(){

    const cards = [
        { name: "Bouquet", image: img1 },
        { name: "Flower Decorations", image: img2 },
        { name: "Birthday Celebrations", image: img3 },
        { name: "Bridal Makeup", image: img4 },
        { name: "Dance Show", image: img5 },
        { name: "DJ Setup", image: img6 },
        { name: "Sweets", image: img7 },
        { name: "OG Flower Garland", image: img8 },
        { name: "Furniture(Seeru)", image: img9 },
        { name: "Groom Makeup", image: img10 },
        { name: "Wedding Cars", image: img14 },
        { name: "Plastic Garland", image: img12 },
        { name: "Boutique Tailoring", image: img13 },
        { name: "Mehendi", image: img15 },
        { name: "Hotel Rooms", image: img16 },
        { name: "Photos & Videography", image: img17 },
        { name: "Kids Toys Show", image: img18 },
        { name: "Catering Services", image: img19 },
        { name: "Stage Decoration", image: img20 },
        { name: "Invitation Models", image: img11 },
    ];

    return(<>

        <section className="cont1">

            <h2 className="cont1-heading" data-aos="fade-down">
                <img src={logo} alt="VK Fest Hub logo" className="heading-logo" />
                <span className="heading-plain">Wedding</span>
                <span className="heading-box">Services</span>
            </h2>

            <div className="cont1-grid">
                {cards.map((card, index) => (
                    <div
                        className="cont1-item"
                        key={index}
                        data-aos="fade-up"
                        data-aos-delay={(index % 4) * 100}
                    >
                        <div className="cont1-card">
                            <img src={card.image} alt={card.name} className="card-image" />

                            <div className="card-name-box">
                                <h3 className="card-name">{card.name}</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </section>

    </>);
}
export default Cont1;