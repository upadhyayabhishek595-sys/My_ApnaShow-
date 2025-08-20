import React, { useEffect, useState } from "react";
import { IoTicketOutline } from "react-icons/io5";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { SetSelectedCity } from "./features/citySlice";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { Link } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
const Footer = () => {
  const dispatch = useDispatch();
  // const SelectedCity = useSelector((state) => state.city.SelectedCity); // Get the selected city from Redux state

  const { SelectedCity, values } = useSelector((state) => state.city);

  const [cities, setCity] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/viewall/data")
      .then((response) => {
        setCity(response.data);
        // console.log(response.data)
      })
      .catch((error) => {
        setCity(error);
      });
  }, []);

  const handleClick = (city) => {
    dispatch(SetSelectedCity(city));
    window.scrollTo({
      top: 0,
      behavior: "smooth", // for a smooth scroll effect
    });
  };
  return (
    <>
      <ScrollToTop />

      <div className="bg-newoffwhite w-full py-5 px-4 md:px-20 lg:px-36 h-auto">
        <span className="block text-lg border-b border-gray-300 font-bold font-roboto py-2 mb-4 text-center md:text-left">
          EXPLORE EVENTS IN TRENDING CITIES
        </span>
        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          {cities
            .filter((a) => a.city.toLowerCase().includes(values.toLowerCase())) // Case-insensitive filtering
            .filter(
              (
                value,
                index,
                self // Remove duplicates based on lowercase city names
              ) =>
                index ===
                self.findIndex(
                  (t) =>
                    t.city.toLowerCase() === value.city.toLowerCase() // Compare lowercase values to handle case-insensitivity
                )
            )
            .slice(0, 5)
            .map((a, index) => {
              // Function to capitalize the first letter and make the rest lowercase
              const formattedCity =
                a.city.charAt(0).toUpperCase() + a.city.slice(1).toLowerCase();

              return (
                <div
                  key={index}
                  onClick={() => handleClick(a.city)}
                  className={`p-2.5 text-sm font-semibold rounded-lg cursor-pointer transition-all duration-300 ease-in-out ${
                    SelectedCity === a.city
                      ? "bg-primary text-white"
                      : "bg-white text-black hover:bg-gray-100"
                  }`}
                >
                  {formattedCity}
                </div>
              );
            })}
        </div>
      </div>

      <div className="w-full h-auto bg-primary text-white py-16 px-4 md:px-16 lg:px-36">
        <div className="flex flex-col items-center pb-7 text-center lg:text-left">
          <h1 className="text-3xl font-extrabold font-roboto flex justify-center md:justify-start w-full">
            Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-sky-500" />
          </h1>
          <p className="text-sm pt-2">
            Apnashow.in is a platform that helps you discover and buy the best
            in events, travel, and food in your city. We curate experiences that
            are worth your time and money, whether it’s live shows, concerts, or
            special culinary events.
          </p>
        </div>

        <ul className="flex flex-wrap justify-center gap-4 font-semibold text-lg cursor-pointer pb-7 lg:justify-start">
          <li>
            <Link to="/about-us">ABOUT US</Link>
          </li>
          <li>
            <Link to="/work-with-us">WORK WITH US</Link>
          </li>
          <li>
            <Link to="/privacy-policy">PRIVACY POLICY</Link>
          </li>
          <li>
            <Link to="/terms-conditions">TERMS & CONDITIONS</Link>
          </li>
          <li>
            <Link to="/faqs">FAQS</Link>
          </li>
        </ul>

        <div className="pb-7 text-center lg:text-left">
          <p className="text-lg font-semibold mb-4">Event Highlights:</p>
          <p className="text-sm mb-4">
            Stay updated with exclusive events and shows happening in your city.
            From concerts to stand-up comedy, Apnashow.in brings you the best
            entertainment experiences. Don't miss out on upcoming events that
            you'll love!
          </p>
          <Link to="/allEvents">
            <button className="bg-sky-500 text-white px-6 py-2 rounded-md hover:bg-secondary-dark">
              Explore Upcoming Events
            </button>
          </Link>
        </div>

        <div className="pb-7 text-center lg:text-left">
          <p className="text-lg font-semibold mb-4">Find us on:</p>
          <div className="flex md:justify-start justify-center gap-6">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300"
            >
              <FaFacebookF size={24} />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300"
            >
              <FaInstagram size={24} />
            </a>
            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300"
            >
              <FaTwitter size={24} />
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300"
            >
              <FaYoutube size={24} />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-300"
            >
              <FaLinkedinIn size={24} />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-700 pt-4 flex flex-col lg:flex-row justify-between items-center">
          <p className="text-sm text-gray-500 text-center lg:text-left">
            © 2024 Apnashow.in. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2 lg:mt-0">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-300">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-300">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-300">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
