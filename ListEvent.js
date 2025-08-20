import React, { useEffect, useState } from 'react'
import { IoTicketOutline } from "react-icons/io5";
import { GrLocation } from "react-icons/gr";
import img1 from "../images/lyoe-banner-3.jpg"
import img2 from "../images/icon1-2.svg"
import img3 from "../images/easy-distribution.svg"
import img4 from "../images/icon2-1.svg"
import img5 from "../images/interactive.png"
import img6 from "../images/track-analytics.svg"
import img7 from "../images/demo-bg.jpeg"
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import comedy from "../images/Comedy.png"
import music from "../images/Music.png"
import workshop from "../images/Workshop.png"
import Aos from 'aos';
import 'aos/dist/aos.css'
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Link } from 'react-scroll';
import { RxCross1 } from "react-icons/rx";
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import {  setUserEventData } from '../features/citySlice';
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import Swal from "sweetalert2";

const emailValidationRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
const passwordValidationRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

// Login validation schema
const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email')
    .matches(emailValidationRegex, 'Email must end with @gmail.com')
    .required('Email is required'),
  password: Yup.string()
    .matches(passwordValidationRegex, 'Password must be at least 8 characters, include one letter, one number, and one special character')
    .required('Password is required')
});

// Registration validation schema
const RegisterSchema = Yup.object().shape({
  name: Yup.string()
    .matches(/^[A-Za-z]+ [A-Za-z]+$/, 'Enter your first and last name')
    .required('Name is required'),
  email: Yup.string()
    .email('Invalid email')
    .matches(emailValidationRegex, 'Email must end with @gmail.com')
    .required('Email is required'),
  password: Yup.string()
    .matches(passwordValidationRegex, 'Password must be at least 8 characters, include one letter, one number, and one special character')
    .required('Password is required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Confirm password is required')
});

const ListEvent = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [email, setEmail] = useState(false);
  const [registerUser, setUserRegister] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [user, setUser] = useState(false);
  const [nameValue, setNameValue] = useState('');

  const navigate = useNavigate();
  const dispatch = useDispatch();
  useEffect(() => {
    // Listen for scroll events
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsScrolled(true); // Set the navbar to be white when scrolled
      } else {
        setIsScrolled(false); // Keep navbar transparent when at the top
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  useEffect(() => {
    Aos.init({
      duration: 300,
      offset: 200,
      easing: 'ease-in-out',
      once: true,
      // mirror: true, 
    });



  }, [])

  const handleLogin = (values, { setSubmitting, setFieldError }) => {

    const loginData = {
      email: values.email,
      password: values.password,
    }

    axios.post("http://localhost:8080/auth/login",loginData)
    .then(response =>{
      console.log("User login data saved successfully:", response.data);
      setUser(response.data);    

      const { name, email } = response.data;
        
              if (name && email) {
                localStorage.setItem("EventuserName", name);
                localStorage.setItem("EventuserEmail", email);
                CloseLoginDiv();
                setLoginSuccess(true);
                setEmail(false);        
                Swal.fire({
                  title: "Login Successful!",
                  text: "You have successfully logged in.",
                  icon: "success",
                  color: "#ffffff",
                  background: "rgb(12, 23, 47)",
                  confirmButtonColor: "#0ea5e9",
                  timer: 3000,  // Duration in milliseconds (3000 ms = 3 seconds)
                  timerProgressBar: true,
                });
                
                navigate("/adminTable")
              } else {
                console.log("Login failed. Response did not contain name/email.");
                setFieldError("submit", "Incorrect email or password.");
              }
    })
    .catch(error =>{
      if (error.response && error.response.status === 401) {
        setFieldError("email", "Incorrect email or password.");
        setFieldError("password", "Incorrect email or password.");
      } else {
        setFieldError("email", "An unexpected error occurred. Please try again.");
      }

    })
    .finally(() => {
      setSubmitting(false);
    });
  };


  const CloseLoginDiv = () => {
    // setProfile(false);
    setEmail(false);
    // setEmailDetails('');
    setUserRegister(false)
  }


  const handleRegister = (values, { setSubmitting }) => {
    const saveData = {
      name: values.name,
      email: values.email,
      password: values.password,
    }

    axios.post("http://localhost:8080/user/userDetails",saveData)
    .then(response =>{
      console.log("User details saved successfully:", response.data);

    })
    .catch(error =>{
      console.error("Error saving user details:", error);

    })

    // dispatch(setUserInfo({ name: values.name, email: values.email }));
    setSubmitting(false);
    gotoRegister();
  };


  const gotoLogin = () =>{
    setEmail(!email);
    setUserRegister(!registerUser);
  }

  const gotoRegister = () => {
    setUserRegister(!registerUser);
    setEmail(!email);
  }
  return (
    <>

{loginSuccess && (
        <div className="fixed inset-0 flex justify-center items-center z-50">
          <div className="bg-sky-600 w-80 flex justify-start  gap-2 text-xl text-white text-center p-2 items-center rounded-lg -mt-96 shadow-lg">
            <IoIosCheckmarkCircleOutline className='text-2xl' /> Login successful!
          </div>
        </div>
      )}
      <div className='w-full h-full'>
        <nav className={`md:flex hidden justify-between items-center border py-4 px-20  w-full bg-white z-50 ${isScrolled ? "md:flex md:fixed" : "md:hidden"}`}>
          <RouterLink to="/"> <h1 className='text-3xl font-extrabold flex'>Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-sky-500" /></h1></RouterLink>
          <ul className='flex justify-center items-center gap-5 text-lg text-gray-600 font-medium'>
            <Link to="price" smooth={true} duration={500} offset={-90}><li className='hover:border-b cursor-pointer border-black' >Price</li></Link>
            <Link to='Featured' smooth={true} duration={500} offset={-85}><li className='hover:border-b cursor-pointer border-black'>Featured</li></Link>
            <Link to='Details' smooth={true} duration={500} offset={-85}><li className='hover:border-b cursor-pointer border-black'>Details</li></Link>
            <Link to="Demo" smooth={true} duration={500} offset={-85}>
              <button className="add-button border bg-rose-600 text-white font-semibold  p-2 px-3 py-3 rounded-lg font-korolev">
                Watch Demo
              </button>
            </Link>
          </ul>
        </nav>
        <div className='w-full h-full relative'>
          <nav className='md:flex hidden justify-between items-center py-4 px-20 pr-28 bg-transparent z-50 absolute w-full'>
            <RouterLink to="/"> <h1 className='text-3xl font-extrabold flex text-white'>Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-sky-500" /></h1></RouterLink>
            <ul className='flex justify-center items-center gap-5 text-lg text-white font-medium'>
              <Link to="price" smooth={true} duration={500} offset={-90}><li className='hover:border-b cursor-pointer border-white'>Price</li></Link>
              <Link to='Featured' smooth={true} duration={500} offset={-85}><li className='hover:border-b cursor-pointer border-white'>Featured</li></Link>
              <Link to='Details' smooth={true} duration={500} offset={-85}><li className='hover:border-b cursor-pointer border-white'>Details</li></Link>
              {/* <li className='hover:border-b cursor-pointer border-white'>Feedback</li> */}
              <Link to="Demo" smooth={true} duration={500} offset={-85}>
                <button className="add-button border bg-white text-black font-semibold  p-2 px-3 py-3 rounded-lg font-korolev">
                  Watch Demo
                </button>
              </Link>
            </ul>

          </nav>
          <img src={img1} alt="img error" className='w-full h-screen object-cover' />
          <div className="absolute inset-0 bg-gradient-to-l from-primary/20 via-transparent to-primary"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary/100 via-transparent to-primary"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/100 via-transparent to-primary"></div>



          <div className='absolute top-16 md:top-32 lg:top-48 left-5 md:left-10 lg:left-20 w-11/12 md:w-3/4 lg:w-2/4 h-auto'>
            <RouterLink to="/"> <h1 className='text-3xl md:hidden mb-20 font-extrabold flex text-white'>Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-sky-500" /></h1></RouterLink>
            <h1 className='text-white text-3xl md:text-5xl lg:text-6xl mb-4 md:mb-6 lg:mb-8 font-korolev font-bold'>
              Publish your event in under <span className='text-sky-400'>five</span> minutes.
            </h1>
            <p className='text-2xl text-white pr-10 font-semibold mb-10'>Craft unique experiences using our simple and powerful event platform. Create, ticket and host both on-ground and digital events on a platform used by millions of live event loving fans.</p>
            <Link to='price' smooth={true} duration={500} offset={-85}><button className='text-base text-white font-semibold font-korolev bg-rose-600 p-2 rounded-md px-5 py-3'>LIST YOUR EVENT</button> </Link>
          </div>
        </div>


        <div className='w-full h-full px-6 md:px-12 lg:px-44 py-12' id='Details'>
          {/* 01 */}
          <div className='w-full flex flex-col lg:flex-row justify-between items-center mb-12'>
            <div className='w-full lg:w-2/4 mb-8 lg:mb-0'>
              <p className='text-gray-500 mb-2'>01</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev'>Easy Event</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev mb-4'>Setup</p>
              <p className='font-korolev text-sm md:text-base lg:text-lg'>
                List your event in under five minutes. Our all-in-one platform lets you set up, sell event tickets, host them, generate reports and collect payments.
              </p>
            </div>
            <div className='w-full lg:w-2/3 flex justify-center'>
              <div className='relative'>
                <img src={img2} alt="img error" className='w-64 md:w-72 lg:w-80 h-64 md:h-72 lg:h-72 transition-transform duration-500 ease-in-out hover:scale-110' />
              </div>
            </div>
          </div>

          {/* 02 */}
          <div className='w-full flex flex-col lg:flex-row justify-between items-center mb-12'>
          <div className='w-full md:hidden block'>
              <p className='text-gray-500 mb-2'>02</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev'>Smart</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev mb-4'>Ticketing</p>
              <p className='font-korolev text-sm md:text-base lg:text-lg'>
                Integrated attendee management and guest list management. An event ticketing system with automated reminders to ticket buyers.
              </p>
            </div>
            <div className='w-full lg:w-2/3 flex justify-center lg:justify-start mb-8 lg:mb-0'>
              <div className='relative'>
                <img
                  src={img4}
                  alt="img error"
                  className='w-64 md:w-72 lg:w-80 h-64 md:h-72 lg:h-72 transition-transform duration-500 ease-in-out hover:scale-110 lg:ml-20'
                />
              </div>
            </div>
            <div className='w-full lg:w-2/4 mb-8 lg:mb-0 lg:block hidden'>
              <p className='text-gray-500 mb-2'>02</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev'>Smart</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev mb-4'>Ticketing</p>
              <p className='font-korolev text-sm md:text-base lg:text-lg'>
              Integrated attendee management and guest list management. An event ticketing system with automated reminders to ticket buyers.
              </p>
            </div>
          </div>

          {/* 03 */}
          <div className='w-full flex flex-col lg:flex-row justify-between items-center mb-12'>
            <div className='w-full lg:w-2/4 mb-8 lg:mb-0'>
              <p className='text-gray-500 mb-2'>03</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev'>Extensive</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev mb-4'>Distribution</p>
              <p className='font-korolev text-sm md:text-base lg:text-lg'>
                Your events get auto-listed and you benefit from our network of 10 million+ across insider.
              </p>
            </div>
            <div className='w-full lg:w-2/3 flex justify-center'>
              <div className='relative'>
                <img
                  src={img3}
                  alt="img error"
                  className='w-64 md:w-72 lg:w-80 h-64 md:h-72 lg:h-72 transition-transform duration-500 ease-in-out hover:scale-110'
                />
              </div>
            </div>
          </div>

          {/* 04 */}
          <div className='w-full flex flex-col lg:flex-row justify-between items-center mb-12'>
          <div className='w-full md:hidden block'>
              <p className='text-gray-500 mb-2'>04</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev'>Host Virtual</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev mb-4'>Experiences</p>
              <p className='font-korolev text-sm md:text-base lg:text-lg'>
                Stream live or pre-recorded content while you engage and interact with your audience via live chat, polls, Q&A, and more.
              </p>
            </div>
            <div className='w-full lg:w-2/3 flex justify-center lg:justify-start mb-8 lg:mb-0'>
              <div className='relative'>
                <img
                  src={img5}
                  alt="img error"
                  className='w-64 md:w-72 lg:w-80 h-64 md:h-72 lg:h-72 transition-transform duration-500 ease-in-out hover:scale-110 lg:ml-20'
                />
              </div>
            </div>
            <div className='w-full lg:w-2/4 md:block hidden'>
              <p className='text-gray-500 mb-2'>04</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev'>Host Virtual</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev mb-4'>Experiences</p>
              <p className='font-korolev text-sm md:text-base lg:text-lg'>
                Stream live or pre-recorded content while you engage and interact with your audience via live chat, polls, Q&A, and more.
              </p>
            </div>
          </div>

          {/* 05 */}
          <div className='w-full flex flex-col lg:flex-row justify-between items-center'>
            <div className='w-full lg:w-2/4 mb-8 lg:mb-0'>
              <p className='text-gray-500 mb-2'>05</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev'>Extensive</p>
              <p className='text-black text-xl md:text-2xl lg:text-3xl font-bold font-korolev mb-4'>Distribution</p>
              <p className='font-korolev text-sm md:text-base lg:text-lg'>
                Your events get auto-listed and you benefit from our network of 10 million+ across insider.
              </p>
            </div>
            <div className='w-full lg:w-2/3 flex justify-center'>
              <div className='relative'>
                <img
                  src={img6}
                  alt="img error"
                  className='w-64 md:w-72 lg:w-80 h-64 md:h-72 lg:h-72 transition-transform duration-500 ease-in-out hover:scale-110'
                />
              </div>
            </div>
          </div>
        </div>



        <div className='w-full h-full bg-offwhite flex flex-col justify-center items-center py-10' id='price'>
  {/* Section Heading */}
  <h1 className='text-2xl md:text-4xl font-korolev font-bold text-center'>Get Started</h1>
  <p className='text-sm md:text-base text-center px-4 md:px-10 mb-10'>
    Choose a plan to start listing your events. Our creator-friendly pricing is designed with you in mind to ensure it's easy and viable.
  </p>

  {/* Subheading */}
  <h1 className='text-xl md:text-3xl font-korolev mb-4 text-center'>On-ground Events</h1>

  {/* Pricing Card */}
  <div className='w-[300px] md:w-[380px] h-full text-center rounded-xl bg-white shadow-lg'>
    {/* Card Header */}
    <p className='bg-sky-400 text-white rounded-t-xl text-lg md:text-2xl py-5 font-semibold font-korolev'>
      REGULAR
    </p>

    {/* Card Content */}
    <div className='py-5 md:py-7 px-4 md:px-8'>
      {/* Pricing Details */}
      <div className='border-b text-sm md:text-lg pb-4 md:pb-7 font-semibold font-korolev'>
        STARTING FROM 10% COMMISSION
      </div>

      {/* Features */}
      <p className='py-4 md:py-6 text-left text-sm md:text-base font-korolev'>
        Sell tickets to events happening on-ground/at a venue.
      </p>
      <p className='py-4 md:py-6 text-left text-sm md:text-base font-korolev'>
        Specify safety measures available at the event.
      </p>
      <p className='py-4 md:py-6 text-left text-sm md:text-base font-korolev'>
        Manage a guest list and share updates.
      </p>

      {/* onClick={() =>  setUserRegister(!registerUser)} */}
     {/* <RouterLink to="/adminTable"> */}
     <button onClick={() =>  setUserRegister(!registerUser)} className="add-button border bg-sky-400 hover:bg-rose-600 text-white font-semibold p-2 px-5 py-3 rounded-lg hover:border font-korolev">
        SIGN UP
      </button>
     {/* </RouterLink> */}
   
    </div>
  </div>
</div>


<div className='w-full h-[300px] md:h-[400px] relative' id='Demo'>
  <img src={img7} alt="img error" className='w-full h-full object-cover' />
  
  {/* Overlay */}
  <div className='bg-black opacity-45 absolute inset-0'></div>
  
  {/* Content */}
  <div className='absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4'>
    {/* Heading */}
    <h1 className='text-3xl md:text-5xl font-korolev font-bold mb-4'>
      Watch A Demo
    </h1>
    
    {/* Description */}
    <p className='text-sm md:text-base mb-6'>
      Attend our on-demand webinar and explore digital event formats and features available.
    </p>
    
    {/* Button */}
    <button className="add-button bg-rose-600 hover:bg-rose-700 text-white font-semibold px-6 py-3 rounded-lg font-korolev">
      REGISTER NOW
    </button>
  </div>
</div>


<div className='w-full h-full bg-offwhite flex flex-col justify-center items-center py-14' id='Featured'>
  <h1 className='text-2xl md:text-4xl font-korolev font-bold mb-4'>Featured Genres</h1>
  <p className='mb-10 text-sm md:text-base text-center px-4 md:px-0'>
    Choose from a mix of stay-in and step-out events across our curated categories.
  </p>
  <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 px-4 md:px-0'>
    <RouterLink to={`/comedy`}>
      <img 
        src={comedy} 
        alt="Comedy" 
        className='rounded-lg w-full sm:w-72 md:w-96 transition-transform duration-500 ease-in-out cursor-pointer hover:scale-105 h-40 md:h-56' 
      />
    </RouterLink>
    <RouterLink to={`/music`}>
      <img 
        src={music} 
        alt="Music" 
        className='rounded-lg w-full sm:w-72 md:w-96 transition-transform duration-500 ease-in-out cursor-pointer hover:scale-105 h-40 md:h-56' 
      />
    </RouterLink>
    <RouterLink to={`/allEvents`}>
      <img 
        src={workshop} 
        alt="Workshop" 
        className='rounded-lg w-full sm:w-72 md:w-96 transition-transform duration-500 ease-in-out cursor-pointer hover:scale-105 h-40 md:h-56' 
      />
    </RouterLink>
  </div>
</div>


        <div className='w-full h-auto bg-primary text-white py-16 px-4 md:px-16 lg:px-36'>

          <div className='flex flex-col items-center pb-7 text-center lg:text-left'>
            <h1 className='text-3xl font-extrabold font-roboto flex justify-center md:justify-start w-full'>
              Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-sky-500" />
            </h1>
            <p className='text-sm pt-2'>
              Apnashow.in is a platform that helps you discover and buy the best in events, travel, and food in your city. We curate experiences that are worth your time and money, whether it’s live shows, concerts, or special culinary events.
            </p>
          </div>

          <ul className='flex flex-wrap justify-center gap-4 font-semibold text-lg cursor-pointer pb-7 lg:justify-start'>
            <li>ABOUT US</li>
            <li>WORK WITH US</li>
            <li>PRIVACY POLICY</li>
            <li>TERMS & CONDITIONS</li>
            <li>FAQS</li>
          </ul>

          <div className='pb-7 text-center lg:text-left'>
            <p className='text-lg font-semibold mb-4'>Event Highlights:</p>
            <p className='text-sm mb-4'>
              Stay updated with exclusive events and shows happening in your city. From concerts to stand-up comedy, Apnashow.in brings you the best entertainment experiences. Don't miss out on upcoming events that you'll love!
            </p>
            <div className='mt-4'>
              <a href="/events" className="bg-sky-500 text-white px-6 py-2 rounded-md hover:bg-secondary-dark">
                Explore Upcoming Events
              </a>
            </div>
          </div>

          <div className='pb-7 text-center lg:text-left'>
            <p className='text-lg font-semibold mb-4'>Find us on:</p>
            <div className='flex md:justify-start justify-center gap-6'>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className='hover:text-gray-300'><FaFacebookF size={24} /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className='hover:text-gray-300'><FaInstagram size={24} /></a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className='hover:text-gray-300'><FaTwitter size={24} /></a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className='hover:text-gray-300'><FaYoutube size={24} /></a>
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className='hover:text-gray-300'><FaLinkedinIn size={24} /></a>
            </div>
          </div>

          <div className='mt-8 border-t border-gray-700 pt-4 flex flex-col lg:flex-row justify-between items-center'>
            <p className='text-sm text-gray-500 text-center lg:text-left'>© 2024 Apnashow.in. All rights reserved.</p>
            <div className='flex flex-wrap justify-center gap-4 mt-2 lg:mt-0'>
              <a href="#" className='text-sm text-gray-500 hover:text-gray-300'>Privacy Policy</a>
              <a href="#" className='text-sm text-gray-500 hover:text-gray-300'>Terms of Service</a>
              <a href="#" className='text-sm text-gray-500 hover:text-gray-300'>Refund Policy</a>
            </div>
          </div>
        </div>
      </div>

      {registerUser && (
        <div className="fixed inset-0 flex justify-center items-center z-50" onClick={CloseLoginDiv}>
                    <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="relative bg-white w-full md:w-3/5 m-4 lg:w-[450px] h-auto  pb-10 z-10 rounded-xl flex justify-center p-4" onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex flex-col items-center text-center">
              <div className="h-10 w-full flex justify-end cursor-pointer mb-5 md:mb-0">
                {/* <HiArrowLeft className="text-2xl font-thin hover:text-sky-500" onClick={() => setUserRegister(!registerUser)} /> */}
                <RxCross1 className="text-2xl font-thin hover:text-rose-600" onClick={CloseLoginDiv} />
              </div>
              <h1 className="text-xl md:text-4xl font-korolev">Signup</h1>

              <Formik
                initialValues={{ name: '', email: '', password: '', confirmPassword: '' }}
                validationSchema={RegisterSchema}
                onSubmit={handleRegister}
              >
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
                  <form onSubmit={handleSubmit} className="w-full md:w-96">
                    <div className="w-full border-2 mt-5 mb-5 flex items-center gap-2 rounded-md">
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={values.name}
                        onChange={(e) => {
                          handleChange(e);
                          // setNameValue(e.target.value);
                        }}
                        onBlur={handleBlur}
                        className="w-full h-full px-2 py-2.5 rounded-md text-black border-none text-lg placeholder:text-neutral-400"
                        required
                      />
                    </div>
                    <p className="error text-start text-red-500">{errors.name && touched.name && errors.name}</p>

                    <div className="w-full border-2 mt-5 mb-5 flex items-center gap-2 rounded-md">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full h-full px-2 py-2.5 rounded-md text-black border-none text-lg placeholder:text-neutral-400"
                        required
                      />
                    </div>
                    <p className="error text-start text-red-500">{errors.email && touched.email && errors.email}</p>

                    <div className="w-full border-2 mt-5 mb-5 flex items-center gap-2 rounded-md">
                      <input
                        type="password"
                        name="password"
                        placeholder="Create password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full h-full px-2 py-2.5 rounded-md text-black border-none text-lg placeholder:text-neutral-400"
                        required
                      />
                    </div>
                    <p className="error text-red-500 text-start">{errors.password && touched.password && errors.password}</p>

                    <div className="w-full border-2 mt-5 mb-5 flex items-center gap-2 rounded-md">
                      <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        value={values.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full h-full px-2 py-2.5 rounded-md text-black border-none text-lg placeholder:text-neutral-400"
                        required
                      />
                    </div>
                    <p className="error text-red-500 text-start">{errors.confirmPassword && touched.confirmPassword && errors.confirmPassword}</p>

                    <button
                      type="submit"
                      className={`w-full md:w-96 border border-gray-300 py-2 rounded-md text-xl md:text-2xl font-bold ${!errors.email && !errors.password && !errors.confirmPassword ? 'bg-sky-500 text-white' : 'bg-gray-300 text-gray-500'
                        }`}
                      disabled={isSubmitting}
                    >
                      CONTINUE
                    </button>

                    <span>
                      Already have an account?{' '}
                      <span className="text-sky-500 cursor-pointer" onClick={gotoLogin}>
                        Login
                      </span>
                    </span>
                  </form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      )}

               
      {email && (
        <div className="fixed inset-0 flex justify-center items-center z-50" onClick={CloseLoginDiv}>
                              <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="relative bg-white w-full md:w-3/5 lg:w-[450px] h-auto m-4 md:h-auto z-10 rounded-xl flex justify-center p-4 pb-12" onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex flex-col items-center text-center">
              <div className="h-10 w-full flex justify-end cursor-pointer mb-5 md:mb-0">
                {/* <HiArrowLeft className="text-2xl font-thin hover:text-sky-500" onClick={() => setEmail(!email)} /> */}
                <RxCross1 className="text-2xl font-thin hover:text-rose-600"  onClick={CloseLoginDiv}/>
              </div>
              <h1 className="text-xl md:text-4xl font-korolev">Login</h1>

              <Formik
                initialValues={{ email: '', password: '' }}
                validationSchema={LoginSchema}
                onSubmit={handleLogin}
              >
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
                  <form onSubmit={handleSubmit} className="w-full md:w-96">
                    <div className="w-full border-2 mt-5 mb-5 flex items-center gap-2 rounded-md">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={values.email}
                        onChange={(e) => {
                          handleChange(e);
                        }}
                        onBlur={handleBlur}
                        className="w-full h-full px-2 py-2.5 rounded-md text-black border-none text-lg placeholder:text-neutral-400"
                        required
                      />
                    </div>
                    <p className="text-red-500 text-start">{errors.email && touched.email && errors.email}</p>
                    <div className="w-full border-2 mt-5 mb-5 flex items-center gap-2 rounded-md">
                      <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full h-full px-2 py-2.5 rounded-md text-black border-none text-lg placeholder:text-neutral-400"
                        required
                      />
                    </div>
                    <p className="text-red-500">{errors.password && touched.password && errors.password}</p>

                    {errors.submit && <div className="text-red-500 text-start -mt-3.5 mb-1">{errors.submit}</div>}

                    <button
                      type="submit"
                      className={`w-full md:w-96 border border-gray-300 py-2 rounded-md text-xl md:text-2xl font-bold ${!errors.email && !errors.password ? 'bg-sky-500 text-white' : 'bg-gray-300 text-gray-500'
                        }`}
                      disabled={isSubmitting}
                    >
                      CONTINUE
                    </button>

                    <span>
                      Don't have an account?{' '}
                      <span className="text-sky-500 cursor-pointer" onClick={gotoRegister}>
                        Signup
                      </span>
                    </span>
                  </form>
                )}
              </Formik>

            </div>
          </div>
        </div>

      )}


    

      
    </>
  )
}

export default ListEvent
