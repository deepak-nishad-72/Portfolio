// src/pages/About.js
import React from "react";

const About = () => {
  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-36">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-green-500">
        About Me
      </h1>
      
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-8 md:space-y-0 md:space-x-10">
        
        {/* Text Section */}
        <div className="md:w-2/3 space-y-4">
          <p className="text-lg leading-8 text-white">
            Hi! I'm <span className="font-semibold text-green-500">Deepak Kumar</span>, a passionate web developer with a love for creating beautiful and functional websites and applications.  
          </p>
          <p className="text-lg leading-8 text-white">
            I specialize in <span className="font-semibold">HTML, CSS, JavaScript, React, and C/C++</span>. I enjoy turning ideas into reality with clean and responsive designs.  
          </p>
          <p className="text-lg  leading-8 text-white">
            My goal is to build projects that not only look great but also provide excellent user experiences. I am always learning and exploring new technologies to enhance my skills.
          </p>

          <div className="mt-6">
            <h2 className="text-xl font-semibold text-green-500 mb-3">Skills & Expertise:</h2>
            <ul className="list-disc list-inside  space-y-1 text-white">
              <li>Responsive Web Design</li>
              <li>JavaScript & Modern Frameworks (React)</li>
              <li>Backend Basics with Node.js & Express</li>
              <li>Database Management (MongoDB)</li>
              <li>Problem Solving & Algorithms (C/C++)</li>
            </ul>
          </div>
        </div>

        {/* Image Section */}
        <div className="md:w-1/3 flex justify-center md:justify-start">
          <img
            src="/Img/logo.jpg"
            alt="Deepak Kumar"
            className="w-60 h-60 md:w-64 md:h-64 rounded-full border-4 border-green-500 shadow-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
