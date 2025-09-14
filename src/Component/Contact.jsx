import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Yeh function zaroori hai!
  const onSubmit = async (data) => {
     const userInfo = {
      name: data.name,
      email: data.email,
      message: data.message,
     }
     try {
      await axios.post('https://getform.io/f/bdrdkgob', userInfo);
      toast.success("Form submitted successfully!");
     }
      catch (error) {
        console.error("Error");
        toString.error("Failed to submit the form.");
      }
  };

  return (
    <div
      name="Contact"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
    >
      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-3 text-white">Contact Me</h1>
        <p className="text-white">
          I’d love to hear from you! Please fill out the form below to get in touch.
        </p>
      </div>

      {/* Form */}
      <div className="flex justify-center items-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white w-full max-w-lg px-8 py-10 rounded-2xl shadow-lg"
        >
          <h2 className="text-2xl font-semibold mb-6 text-center text-black">
            Send your message
          </h2>

          {/* Full Name */}
          <div className="flex flex-col mb-5">
            <label className="text-black font-medium mb-2">Full Name</label>
            <input
              {...register("name", { required: true })}
              className="shadow rounded-lg border py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
            />
            {errors.name && <span className="text-red-600">This field is required</span>}
          </div>

          {/* Email */}
          <div className="flex flex-col mb-5">
            <label className=" font-medium mb-2 text-black">Email Address</label>
            <input
              {...register("email", { required: true })}
              className="shadow rounded-lg border py-3 px-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-400"
              id="email"
              name="email"
              type="text"
              placeholder="Enter your email address"
            />
            {errors.email && <span className="text-red-600">This field is required</span>}
          </div>

          {/* Message */}
          <div className="flex flex-col mb-5">
            <label className=" font-medium mb-2 text-black">Message</label>
            <textarea
              {...register("message", { required: true })}
              className="shadow rounded-lg border py-3 px-4 text-gray-700 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
              id="message"
              name="message"
              placeholder="Type your message here..."
            />
            {errors.message && <span className="text-red-600">This field is required</span>}
          </div>

          {/* Button */}
          <div className="text-center">
            <button
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out"
              typre="submit"
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;