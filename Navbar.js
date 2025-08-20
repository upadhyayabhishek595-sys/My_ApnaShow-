import React, { useEffect, useState } from 'react'
import { GiPopcorn } from "react-icons/gi";
import { IoTicketOutline } from "react-icons/io5";
import { IoTicket } from "react-icons/io5";
import { GrLocation } from "react-icons/gr";
import { GoSearch } from "react-icons/go";
import { CiUser } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { IoIosArrowUp } from "react-icons/io";
import { HiOutlinePlayCircle } from "react-icons/hi2";
import { IoIosArrowForward } from "react-icons/io";
import { CgMenuLeft } from "react-icons/cg";
import { RxCross1 } from "react-icons/rx";
import { GoMail } from "react-icons/go";
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from 'react-redux';
import { SetSelectedCity, SetValues, setInitials } from './features/citySlice';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { HiArrowLeft } from "react-icons/hi2";
// import { GoogleLogin,googleLogout, useGoogleLogin } from '@react-oauth/google';
import { GoogleLogin, googleLogout } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { FaGoogle, FaRupeeSign } from 'react-icons/fa'; // Importing Google icon from react-icons
import { useAuth0 } from "@auth0/auth0-react";
import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { IoIosCheckmarkCircleOutline } from "react-icons/io";
import { TiTicket } from 'react-icons/ti';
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



const Navbar = () => {
  const [arrowup, setArrowup] = useState(true);
  const [profil, setProfile] = useState(false);
  const [barsfun, setBarsFun] = useState(false);
  const [email, setEmail] = useState(false);
  // const [emaildetails, setEmailDetails] = useState("");
  // const [loginData, setLoginData] = useState(false);
  // const [isGoogleIconVisible, setGoogleIconVisible] = useState(true);
  const [nameValue, setNameValue] = useState('');
  const [registerUser, setUserRegister] = useState(false);
  // const [registeredUsers, setRegisteredUsers] = useState([]); // State to keep track of registered users
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [newValue, setNewValue] = useState(false);
  const [HideBarRespo, setHidebarRespo] = useState(true);
  const [responsiveData, setRepoData] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // const initialss = useSelector((state) => state.city.initials);
  const { initials, Username, emailData } = useSelector((state) => state.city);

  const handleLogin = (values, { setSubmitting, setFieldError }) => {
    const loginData = {
      email: values.email,
      password: values.password,
    };

    if (values.email === "admin@gmail.com" && values.password === "Admin*05") {
      // window.location.href = "/admin-dashboard"; // Redirect to admin panel
      return navigate("/adminTable");
    }

    axios
      .post("http://localhost:8080/auth/login", loginData)
      .then((response) => {
        const { name, email } = response.data;

        if (name && email) {
          localStorage.setItem("userName", name);
          localStorage.setItem("userEmail", email);
          dispatch(setInitials(false));
          dispatch(setInitials({
            initials: name.split(' ').map(word => word.charAt(0)).slice(0, 2).join(''),
            Username: name,
            emailData: email
          }));
          CloseLoginDiv();
          setEmail(false);
          setProfile(!profil);
          setHidebarRespo(false);
          setNewValue(true);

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
          
        } else {
          console.log("Login failed. Response did not contain name/email.");
          setFieldError("submit", "Incorrect email or password.");
        }
      })
      .catch((error) => {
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


  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    // console.log(storedName.split(' ').map(word => word.charAt(0)).slice(0, 2).join('').toUpperCase())
    const storedEmail = localStorage.getItem("userEmail");
    if (storedName) {
      // const initials = storedName.split(' ').map(word => word.charAt(0)).slice(0, 2).join('');
      dispatch(setInitials(
        {
          initials: storedName.split(' ').map(word => word.charAt(0)).slice(0, 2).join('').toUpperCase(),
         
          Username: storedName,
          emailData: storedEmail
        }
        
      ));
      setRepoData({ storedName, storedEmail });
      setNewValue(true);
      setHidebarRespo(false);
    } else {
      setNewValue(false);
      setHidebarRespo(true);
      dispatch(setInitials(
        { initials: '', Username: '', emailData: '' }
      ))
    }
  }, [dispatch]);

  const handleRegister = (values, { setSubmitting }) => {


    const saveData = {
      name: values.name,
      email: values.email,
      password: values.password,
    }

    axios.post("http://localhost:8080/user/userDetails", saveData)
      .then(response => {
        console.log("User details saved successfully:", response.data);
      })
      .catch(error => {
        console.error("Error saving user details:", error);

      })

    setSubmitting(false);
    setUserRegister(false);

  };




  const toggleArrow = () => {
    setArrowup(!arrowup);
  }



  const { SelectedCity, values } = useSelector((state) => state.city)


  const [cities, setCity] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/viewall/data")
      .then(response => {
        setCity(response.data);
      })
      .catch(error => {
        setCity(error);
      })
  }, [])

  const fun1 = (e) => {
    dispatch(SetValues(e.target.value));
  }


  const handleClick = (citites) => {
    dispatch(SetSelectedCity(citites));
    dispatch(SetValues(''));
    setArrowup(true);
  }

  const openBars = () => {
    setBarsFun(!barsfun);
  }

  const Changecity = () => {
    setBarsFun(false);
    setArrowup(!arrowup);
  }

  const CloseLoginDiv = () => {
    setProfile(false);
    setEmail(false);
    // setEmailDetails('');
    setUserRegister(false)
  }

  const ResponsiveLogin = () => {
    setEmail(!email)
    setBarsFun(false);
  }

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out from your account!",
      icon: "warning",
      background: "rgb(12, 23, 47)",
      iconColor: "#0ea5e9",
      color: "#ffffff",
      showCancelButton: true,
      confirmButtonText: "Log Out",
      cancelButtonText: "Cancel",
      cancelButtonColor: "rgb(220, 53, 69)",  // Cancel button color
      confirmButtonColor: "#0ea5e9",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Sign Out Successful!",
          text: "You have successfully Signed out from your account.",
          icon: "success",
          color: "#ffffff",
          background: "rgb(12, 23, 47)",
          confirmButtonColor: "#0ea5e9",
          timer: 3000,
          timerProgressBar: true,
        });
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        dispatch(setInitials(''));
        navigate('/');
        setHidebarRespo(true);
        setNewValue(false);
        setBarsFun(false);
        googleLogout();
      }
    });
  }


  const goToProfile = () => {
    navigate('/profile', { state: { activeTab: 'editProfile' } });

    // setLoginData(!loginData);
    setBarsFun(false);
  }

  const googleUser = useSelector((state) => state.city.user);
  const registeredUserss = useSelector((state) => state.city);

  const namess = googleUser?.name || registeredUserss.name || "Guest";
  const emailss = googleUser?.email || registeredUserss.email || "No email provided";


  // if (!googleUser && !registeredUserss) {
  //   return (
  //     <div className='w-full h-screen flex justify-center items-center'>
  //       Loading user data...
  //     </div>
  //   );
  // }


  const handleTicketClick = () => {
    navigate('/profile', { state: { activeTab: 'tickets' } });
    setBarsFun(false);
  };

  const handleWalletClick = () => {
    navigate('/profile', { state: { activeTab: 'wallet' } });
    setBarsFun(false);
  };

  // const navigate = useNavigate();

  const GoToList = () => {
    navigate("/list-your-events")
  }



  // console.log(isGoogleIconVisible,userDatass)
  return (

    <>
      {loginSuccess && (
        <div className="fixed inset-0 flex justify-center items-center z-50">
          <div className="bg-sky-600 w-80 flex justify-start  gap-2 text-xl text-white text-center p-2 items-center rounded-lg -mt-96 shadow-lg">
            <IoIosCheckmarkCircleOutline className='text-2xl' /> Login successful!
          </div>
        </div>
      )}

      <div className='md:py-3 md:pl-4 bg-primary z-50 text-white flex justify-between items-center md:space-x-8 fixed w-full py-1 px-2.5'>
        <div className='hidden md:flex justify-between'>
          <Link to="/"> <h1 className='text-3xl font-extrabold font-roboto flex'>Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-sky-500" /></h1></Link>
          <Link to='/allEvents'>
            <div className='ml-3 p-2.5 h-9 border border-sky-600 text-sm bg-sky-500 bg-opacity-5 rounded-full cursor-pointer flex justify-center gap-1 items-center'>
              <GrLocation className='w-5 h-5' /><span className='font-bold font-sans'>Events in {SelectedCity}</span>
            </div>
          </Link>

        </div>

        <div className='relative md:flex hidden justify-evenly w-fit gap-4'>
          {/* <a href="/list-your-events" target="_blank"><div className='p-2 px-2.5 h-10 border text-sm border-gray-700 hover:border-white rounded-full  cursor-pointer flex justify-center gap-1 items-center'><span className='font-bold font-korolev text-sm'>List your events</span></div></a> */}
          <div className='w-10 h-10 rounded-full border border-gray-700 cursor-pointer hover:border-white flex justify-center items-center'><GoSearch className='text-xl' onClick={() => navigate('/search')} /></div>
          <div className={`p-2 h-10 border text-sm border-rose-600 bg-rose-500 bg-opacity-15 rounded-full  cursor-pointer flex justify-center gap-1 items-center`} onClick={toggleArrow}>
            <GrLocation className='w-5 h-5' />
            <span className='font-bold font-sans'>{SelectedCity}</span>
            <span className='text-lg mt-1'>{arrowup ? <IoIosArrowDown /> : <IoIosArrowUp />}</span>
          </div>

          <div className='w-10 h-10 rounded-full border border-gray-700 cursor-pointer hover:border-white flex justify-center items-center'>
            {initials == '' ?
              <CiUser className='text-xl' onClick={() => setEmail(!email)} />
              :
              <Link to={"/profile"}>
                <p>{initials}</p>
              </Link>
            }

          </div>
        </div>



        <div className={`w-10 h-10 bg-white absolute top-16 right-24 rotate-45 ${arrowup ? "hidden" : "visible"}`}></div>
        <div className={`locationdiv fixed lg:top-16 p-2 z-50 right-0 top-14 w-60 h-full bg-white text-black shadow-lg shadow-gray-500 transition-transform duration-1000 ${arrowup ? "hidden" : "visible"}`}>
          <div className='w-full my-2 flex justify-end'>
            <span className='font-bold font-sans text-lg w-full text-center py-1 bg-blue-100 text-blue-600 rounded-md shadow-md hover:bg-blue-200 transition-all'>
              {SelectedCity}
            </span>
          </div>


          <div className='border border-gray-200 rounded-xl p-1 flex justify-evenly items-center cursor-pointer mt-2 mb-2 '>
            <span className='text-3xl text-sky-600'><HiOutlinePlayCircle /></span>
            <span className='font-medium'>Browse Online Events</span>
            <span className='text-lg text-sky-600 mt-1'><IoIosArrowForward /></span>
          </div>
          <div className='border border-gray-200 rounded p-1 flex justify-evenly bg-offwhite  items-center cursor-pointer mb-2'>
            <input type="text" placeholder='Enter city' value={values} className='font-medium p-1 w-40 outline-none bg-offwhite placeholder-zinc-500' onInput={fun1} />
            <span className='text-xl'><GoSearch /></span>
          </div>
          <div className='px-5 h-full py-2 overflow-y-scroll'>
            <ul>
              {cities
                .filter(a => a.city.toLowerCase().includes(values.toLowerCase()))
                .filter((value, index, self) =>
                  index === self.findIndex((t) => (
                    t.city.toLowerCase() === value.city.toLowerCase()
                  ))
                )
                .map((a, index) => {
                  const formattedCity = a.city.charAt(0).toUpperCase() + a.city.slice(1).toLowerCase();

                  return (
                    <li
                      key={index}
                      className='py-2.5 text-base cursor-pointer hover:text-sky-700 hover:ml-2'
                      onClick={() => handleClick(a.city)}
                    >
                      {formattedCity}
                    </li>
                  );
                })
              }
            </ul>

          </div>
        </div>

        <div className='md:hidden flex justify-between items-center py-2.5 '>
          <span className='text-2xl' onClick={openBars}><CgMenuLeft /></span>
          <Link to="/"> <h1 className='text-xl font-extrabold font-roboto flex justify-evenly items-center ml-2'>Apnashow.in <IoTicket className="ml-2 mt-1 text-sky-500" /></h1></Link>
        </div>
        <div className={`md:hidden w-10 h-10 border text-sm rounded-full border-rose-600 bg-rose-500 bg-opacity-15  cursor-pointer flex justify-center items-center`} onClick={toggleArrow}>
          <GrLocation className='text-xl' />
        </div>
        <div className={`md:hidden w-5 h-5 z-10 bg-white absolute top-14 right-5 rotate-45 ${arrowup ? "hidden" : "visible"}`}></div>
      </div>


      {email && (
        <div className="fixed inset-0 flex justify-center items-center z-50" onClick={CloseLoginDiv}>
          <div className="absolute inset-0 bg-black opacity-50"></div>

          <div className="relative bg-white w-full md:w-3/5 lg:w-[450px] h-auto md:h-auto z-10 rounded-xl flex justify-center p-4 pb-12" onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex flex-col items-center text-center">
              <div className="h-10 w-full flex justify-end cursor-pointer mb-5 md:mb-0">
                {/* <HiArrowLeft className="text-2xl font-thin hover:text-sky-500" onClick={() => setEmail(!email)} /> */}
                <RxCross1 className="text-2xl font-thin hover:text-rose-600" onClick={CloseLoginDiv} />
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
                    <p className="text-red-500 text-start mb-1">{errors.password && touched.password && errors.password}</p>

                    {errors.submit && <div className="text-red-500 text-start -mt-3.5 mb-1">{errors.submit}</div>}
                    <button
                      type="submit"
                      className={`w-full md:w-96 border border-gray-300 py-2 rounded-md text-xl md:text-2xl font-bold ${!errors.email && !errors.password ? 'bg-sky-500 text-white' : 'bg-gray-300 text-gray-500'
                        }`}
                      disabled={isSubmitting}>
                      CONTINUE
                    </button>
                    <span>
                      Don't have an account?{' '}
                      <span className="text-sky-500 cursor-pointer" onClick={() => setUserRegister(!registerUser)}>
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

      {registerUser && (
        <div className="fixed inset-0 flex justify-center items-center z-50" onClick={CloseLoginDiv}>
          <div className="relative bg-white w-full md:w-3/5 lg:w-[450px] h-auto pb-10 z-10 rounded-xl flex justify-center p-4" onClick={(e) => e.stopPropagation()}>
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
                          setNameValue(e.target.value);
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
                      <span className="text-sky-500 cursor-pointer" onClick={() => setUserRegister(!registerUser)}>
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


      {barsfun && (<div className={`w-full h-full fixed md:hidden transition-opacity z-50  ${barsfun ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={openBars} >
        <div className='absolute w-full h-full bg-black opacity-20' onClick={() => setBarsFun(false)}></div>
        <div className={`bg-white w-[87vw] h-full fixed py-7  shadow-black shadow-lg transition-transform transform ${barsfun ? 'translate-x-0' : '-translate-x-full'}`} onClick={(e) => e.stopPropagation()}>

          <div className='px-5 border-b-2 border-gray-200'>

            <div className='flex justify-between items-center w-full mb-5'>
              <Link to="/"> <h1 className='text-3xl font-extrabold font-roboto flex justify-evenly items-center'>Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-cyan-500" /></h1></Link>
              <div className='flex justify-end cursor-pointer' onClick={() => setBarsFun(false)}><RxCross1 className='text-2xl font-medium' /></div>
            </div>

            {HideBarRespo && (
              <div>
                <h1 className='text-2xl font-bold text-third -mb-1'>{SelectedCity}</h1>
                <h2 className='text-sky-500 font-bold text-sm cursor-pointer' onClick={Changecity}>Change City</h2>

                <div className='border rounded-md my-3 p-2 flex bg-sky-500 text-white items-center px-4 gap-2 cursor-pointer' onClick={ResponsiveLogin}>
                  <button className='text-xl font-korolev'>Login</button>
                </div>
              </div>
            )}

            {newValue && (
              <div className='py-4'>
                <div>
                  <h1 className='text-2xl font-korolev font-bold text-third'>{Username}</h1>
                  <p className='text-sm font-semibold text-neutral-400'>{emailData}</p>
                </div>
                <div className='py-4 flex gap-5'>
                  {/* <button className='border p-1 text-sm py-1.5 rounded-md px-2.5 bg-offwhite text-neutral-500 w-40 text-start flex items-center gap-1' onClick={handleWalletClick}><FaRupeeSign className='text-xs mt-0.5 text-black' /><span className='text-black -ml-1'>0</span> balance</button> */}
                  <button className='border p-1 text-sm py-1.5 rounded-md px-2.5 bg-offwhite text-neutral-500 w-40 text-start flex items-center gap-1' onClick={Changecity}><GrLocation className='text-sm mt-0.5 text-black' />{SelectedCity}</button>
                </div>
                <button className='flex items-center gap-2 text-lg py-4 text-neutral-500 font-korolev' onClick={handleTicketClick}><IoTicketOutline /><span>Tickets</span></button>
              </div>
            )}
          </div>
          {newValue && (

            <ul className='px-4 py-4 leading-10 text-neutral-500 font-medium'>
              <li className='cursor-pointer' onClick={goToProfile}>Edit Profile</li>
              <li className='cursor-pointer'>About</li>
              <li className='cursor-pointer'>Help</li>
              <li className='cursor-pointer' onClick={handleLogout}>Sign Out</li>
            </ul>

          )}

        </div>
      </div>
      )}

      {/* {user === 'venky8kal05@gmail.com' && (
            <Link to='/adminTable'>
              <button className="add-button border border-rose-600 bg-rose-500 bg-opacity-15 p-2 h-10 px-12 rounded-full absolute  -left-28 hover:border hover:border-rose-600 hover:bg-rose-500 hover:bg-opacity-15 font-korolev">
                Add
              </button>
            </Link>
          )} */}


      {/*           
  // const onSuccess = (response) => {
  //   console.log('Login Success:', response);
  //   const decodedUser = jwtDecode(response.credential);
  //   console.log(decodedUser);
  //   setUser(decodedUser.email);
  //   setGoogleIconVisible(false);
  //   setProfile(false);
  //   dispatch(login(decodedUser));
  //   setHidebarRespo(false);
  //   setNewValue(true);
  // };

  // const onFailure = (response) => {
  //   console.error('Login Failed:', response);
  // }; */}


      {/* <GoogleLogin onSuccess={onSuccess} onError={onFailure} /> */}

    </>
  )
}


export default Navbar
