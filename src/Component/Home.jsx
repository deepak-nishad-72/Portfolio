import React from "react";


import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";

import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa6";

import { ReactTyped } from "react-typed";

function Home() {

    
    return (
        <>
            <div
                name="Home"
                className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-28"
            >
                <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1">
                        <span className="text-xl text-white">Welcome In My Feed</span>
                        <div className="flex space-x-1 text-2xl md:text-4xl text-white">
                            <h1>Hello, I'm a</h1>
                            {/* <span >Developer</span> */}
                            <ReactTyped
                                className="text-red-700 font-bold"
                                strings={["Developer", "Programmer", "Coder"]}
                                typeSpeed={40}
                                backSpeed={50}
                                loop={true}
                            />
                        </div>
                        <br />
                        <p className="text-sm md:text-md text-justify text-white">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                            Quisquam, recusandae consequatur. Accusamus sint libero eligendi
                            laborum fuga repudiandae? Asperiores tempore eos animi dolores
                            corrupti! Sint quos, mollitia architecto aliquam nesciunt, optio
                            cum delectus sit voluptatum aut ratione quaerat veniam aperiam!
                        </p>
                        <br />
                        {/* social media icons */}
                        <div className="flex flex-col items-center md:flex-row justify-between space-y-6 md:space-y-0">
                            <div className="  space-y-2">
                                <h1 className="font-bold text-center text-white">Available on</h1>
                                <ul className="flex space-x-5">
                                    <li>
                                        <a href="https://www.facebook.com/" target="_blank">
                                            <FaSquareFacebook className="text-5xl cursor-pointer text-blue-600 p-2  shadow-black shadow-md hover:scale-110 bg-white rounded-full" />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://www.linkedin.com/" target="_blank">
                                            <FaLinkedin className="text-5xl cursor-pointer text-blue-500 p-2  shadow-black shadow-md hover:scale-110 bg-black rounded-full" />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://www.youtube.com/" target="_blank">
                                            <IoLogoYoutube className="text-5xl cursor-pointer text-red-600 p-2  shadow-black shadow-md hover:scale-110 bg-white rounded-full" />
                                        </a>
                                    </li>
                                    <li>
                                        <a href="https://t.me/" target="_blank">
                                            <FaTelegram className="text-5xl cursor-pointer text-cyan-400 p-2  shadow-black shadow-md hover:scale-110 bg-black rounded-full " />
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className=" space-y-2">
                                <h1 className="font-bold text-center text-white">Currently working on</h1>
                                <div className="flex space-x-5">
                                    <SiMongodb className="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                                    <SiExpress className="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                                    <FaReact className="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                                    <FaNodeJs className="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
}

export default Home;
