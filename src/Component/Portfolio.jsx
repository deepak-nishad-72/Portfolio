// src/pages/Portfolio.js
import React from "react";

const Portfolio = () => {
    const projects = [
        {
            id: 1,
            title: "Amazon Clone",
            desc: "HTML & CSS based clone project.",
            img: "/Img/Amazon.jpg" 
        },
        {
            id: 2,
            title: "Swiggy clone",
            desc: "Personal portfolio with React & Tailwind.",
            img: "/Img/Swiggy.webp"
        },
        {
            id: 3,
            title: "Zomato Clone",
            desc: "Basic login form with validation.",
            img: "/Img/Zomato.jpg"
        },
        {
            id: 4,
            title: "MDDC Grakhpur clone",
            desc: "Basic login form with validation.",
            img: "/Img/Collage.jpg"
        },
        {
            id: 5,
            title: "Weather clone",
            desc: "Basic login form with validation.",
            img: "/Img/Weather.jpg"
        },
        {
            id: 6,
            title: "TIK TAK TUK Clone",
            desc: "Basic login form with validation.",
            img: "/Img/images.png"
        },
        {
            id: 7,
            title: "Clock clone",
            desc: "Basic login form with validation.",
            img: "/Img/clock.jpeg"
        },
        {
            id: 8,
            title: "Rapido clone",
            desc: "Basic login form with validation.",
            img: "/Img/rapido.jpeg"
        },
    ];

    return (
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-36">
            <h1 className="text-4xl font-bold mb-10 text-red-600">Portfolio</h1>
            <div className="grid md:grid-cols-3 gap-8">
                {projects.map(({ id, title, desc, img }) => (
                    <div
                        key={id}
                        className="border rounded-xl overflow-hidden shadow-md hover:shadow-xl  cursor-pointer transition transform hover:-translate-y-2"
                    >
                        <img
                            src={img}
                            alt={title}
                            className="w-full h-48 md:h-60 object-cover"
                        />
                        <div className="p-5">
                            <h2 className="text-xl font-semibold mb-2">{title}</h2>
                            <p className="text-white">{desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Portfolio;
