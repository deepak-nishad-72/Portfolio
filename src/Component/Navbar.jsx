// Navbar.js
import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { MdOutlineClose } from "react-icons/md";
import { Link } from "react-router-dom";


const Navbar = () => {
    const [menu, setMenu] = useState(false);

    const navItems = [
        { id: 1, text: "Home", link: "/" },
        { id: 2, text: "About", link: "/about" },
        { id: 3, text: "Portfolio", link: "/portfolio" },
        { id: 4, text: "Skill", link: "/skill" },
        { id: 5, text: "Contact", link: "/contact" },
    ];
    

    return (
        <>
<div className="flex justify-between items-center px-4 md:px-20 py-4 md:py-6 shadow-md fixed top-0 left-0 right-0  z-50 ">
    {/* Logo */}
    <div className="flex items-center space-x-3">
        <img
            src="/Img/logo.jpg"
            alt="Logo"
            className="h-16 w-16 md:h-20 md:w-20 rounded-full border-2 border-green-500 shadow-md object-cover"
        />
        <h1 className="font-semibold text-xl text-white">
            Deepak <span className="text-green-500 text-2xl">Kumar</span>
        </h1>
    </div>

    {/* Desktop Menu */}
    <ul className="hidden md:flex space-x-8">
        {navItems.map(({ id, text, link }) => (
            <li key={id} className="hover:text-green-500 cursor-pointer text-white border-b-2 border-transparent hover:border-green-500 pb-1 transition">
                <Link to={link}>{text}</Link>
            </li>
        ))}
    </ul>

    {/* Mobile Menu Button */}
    <div
        onClick={() => setMenu(!menu)}
        className="md:hidden cursor-pointer"
    >
        {menu ? <MdOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
    </div>
</div>


            {/* Mobile Menu */}
            {menu && (
                <div className="md:hidden bg-white shadow-md mt-16">
                    <ul className="flex flex-col items-center py-4 space-y-4">
                        {navItems.map(({ id, text, link }) => (
                            <li key={id} className="hover:text-green-500 cursor-pointer">
                                <Link to={link} onClick={() => setMenu(false)}>
                                    {text}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </>
    );
};

export default Navbar;
