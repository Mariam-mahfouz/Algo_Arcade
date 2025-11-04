import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import heroImage from '../assets/hero-image.png';

const Hero = () => {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 lg:px-8 pt-36 pb-20 container mx-auto"
    >
      {/* Left Column */}
      <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
        {/* Badge */}
        <motion.div
          variants={fadeIn('right', 0.2)}
          initial="hidden"
          whileInView="show"
        >
          <div className="flex items-center justify-center md:justify-start gap-2 bg-purple-100 w-fit px-5 py-2 rounded-full shadow-sm hover:bg-purple-200 transition-colors cursor-pointer group">
            <span className="text-purple-700 group-hover:scale-110 transition-transform">⭐</span>
            <span className="text-sm font-semibold text-purple-800">Jump start your growth</span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={textVariant(0.3)}
          initial="hidden"
          whileInView="show"
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-800"
        >
          Unlock Your Child’s Potential With Coding{' '}
          <span className="text-purple-700 relative inline-block">
            Step by Step
            <span className="absolute bottom-0 left-0 w-full h-1 bg-purple-200/70 rounded-full"></span>
          </span>{' '}
          with LuLu
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={fadeIn('up', 0.4)}
          initial="hidden"
          whileInView="show"
          className="text-gray-600 text-lg md:text-xl max-w-xl mx-auto md:mx-0"
        >
          Fun, engaging, and step-by-step programming journeys for ages 9–16.  
          Join <span className="text-purple-600 font-semibold">Algo Arcade</span> and let your child learn, play, and create the future!
        </motion.p>

        {/* Button */}
        <motion.div
          variants={fadeIn('up', 0.5)}
          initial="hidden"
          whileInView="show"
          className="flex justify-center md:justify-start gap-4"
        >
          <Link
            to="/register"
            className="bg-purple-700 text-white px-8 py-4 rounded-xl hover:bg-purple-800 cursor-pointer transition-all hover:shadow-lg hover:shadow-purple-200 active:scale-95 font-semibold"
          >
            Start Your Journey
          </Link>
        </motion.div>
      </div>

      {/* Right Column */}
      <motion.div
        variants={fadeIn('left', 0.5)}
        initial="hidden"
        whileInView="show"
        className="w-full md:w-1/2 mt-16 md:mt-0 pl-0 md:pl-12 flex justify-center"
      >
        <div className="relative">
          <img
            src={heroImage}
            alt="Hero"
            className="rounded-3xl relative z-10 hover:scale-105 transition-transform duration-300 shadow-lg"
          />
          <div className="absolute inset-0 rounded-3xl bg-purple-200/20 blur-3xl -z-10"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
