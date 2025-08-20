import React, { useEffect, useState } from 'react';
import { FaMapMarkerAlt } from "react-icons/fa";
import Slider from "react-slick";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import img1 from "./images/https___res.cloudinary.com_dwzmsvp7f_image_upload_v1593509931_salient-features_icon-features-lang.png";
import img2 from "./images/c_crop,g_custom_v1727427875_yxqa2lpkp0vait4ybhb6.jpg";
import bike from './images/bike.jpg';
import blue from './images/blue.jpg';
import sing from "./images/sing.jpg";
import { PiClockCounterClockwiseLight } from "react-icons/pi";
import axios from 'axios';
import { HiOutlineFire } from "react-icons/hi2";
import { BiSolidRightArrow } from "react-icons/bi";
import { BiSolidLeftArrow } from "react-icons/bi";
import { CiCalendar } from "react-icons/ci";
import { HiOutlineCalendarDays } from "react-icons/hi2";
import { CiLocationOn } from "react-icons/ci";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { IoMusicalNotesOutline } from "react-icons/io5";
import { CgSmileMouthOpen } from "react-icons/cg";
import { LiaLaughSquint } from "react-icons/lia";
import { Link } from 'react-router-dom';
import { GiPaperCrane } from "react-icons/gi";
import { GoSearch } from "react-icons/go";
import { GrMapLocation } from "react-icons/gr";
import { PiMapPinLine } from "react-icons/pi";
import comedies from ".//images/Comedy.png";
import Music from ".//images/Music.png";
import Workshop from ".//images/Workshop.png";
import { SetSelectedCity } from './features/citySlice';
import { useSelector } from 'react-redux';
import { GrLocation } from "react-icons/gr";


const PrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} bg-white w-14 h-10 flex justify-center hover:bg-white hover:opacity-85 items-center z-20 rounded-r-full text-center`}
      style={{ ...style, left: "-35px" }} // Custom positioning
      onClick={onClick}
    >
      <div className='ml-5 text-primary' style={{ fontSize: '24px', cursor: 'pointer', marginTop: '8px' }}><IoIosArrowBack /></div>
    </div>
  );
};

const NextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} bg-white w-14 h-10 flex justify-center hover:bg-white hover:opacity-85 items-center z-20 rounded-l-full text-center`}
      style={{ ...style, right: "-35px" }} // Custom positioning
      onClick={onClick}
    >
      <div className='ml-3 text-primary' style={{ fontSize: '24px', cursor: 'pointer', marginTop: '8px' }}><IoIosArrowForward /></div>
    </div>
  );
};

const Home = () => {
  const [highlighted, setHighlighted] = useState(0);  // Track current highlighted slide
  const [comedy, setComedy] = useState([]);
  const [music, setMusic] = useState([]);
  const filteredComedy = comedy.slice(0, 10);  // Limit to 10 slides
  const [viewrecent, setRecent] = useState(false);





  // const handleSlideClick = (index) => {
  //   console.log(`Slide ${index + 1} clicked`);
  //   alert(`Function ${index + 1} Called!`)

  // };

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsToShow = 3; // Number of items to show at once

  // Function to handle the right button click
  const handleNext = () => {
    if (currentIndex + itemsToShow < comedy.length) {
      setCurrentIndex(currentIndex + itemsToShow);
    }
  };

  // Function to handle the left button click
  const handlePrev = () => {
    if (currentIndex - itemsToShow >= 0) {
      setCurrentIndex(currentIndex - itemsToShow);
    }
  };

  const [currentIndex2, setCurrentIndex2] = useState(0);
  const itemsToShow2 = 1;

  const handleNext2 = () => {
    if (currentIndex2 + itemsToShow2 < comedy.length) {
      setCurrentIndex2(currentIndex2 + itemsToShow2);
    }
  };

  // Function to handle the left button click
  const handlePrev2 = () => {
    if (currentIndex2 - itemsToShow2 >= 0) {
      setCurrentIndex2(currentIndex2 - itemsToShow2);
    }
  };

  //Music function
  const [currentIndex3, setCurrentIndex3] = useState(0);
  const itemsToShow3 = 3;

  const handleNext3 = () => {
    if (currentIndex3 + itemsToShow3 < music.length) {
      setCurrentIndex3(currentIndex3 + itemsToShow3);
    }
  };

  // Function to handle the left button click
  const handlePrev3 = () => {
    if (currentIndex3 - itemsToShow3 >= 0) {
      setCurrentIndex3(currentIndex3 - itemsToShow3);
    }
  };

  const [currentIndex3_1, setCurrentIndex3_1] = useState(0);
  const itemsToShow3_1 = 1;

  const handleNext3_1 = () => {
    if (currentIndex3_1 + itemsToShow3_1 < music.length) {
      setCurrentIndex3_1(currentIndex3_1 + itemsToShow3_1);
    }
  };

  // Function to handle the left button click
  const handlePrev3_1 = () => {
    if (currentIndex3_1 - itemsToShow3_1 >= 0) {
      setCurrentIndex3_1(currentIndex3_1 - itemsToShow3_1);
    }
  };

  //Comedy
  const [currentIndex4, setCurrentIndex4] = useState(0);
  const itemsToShow4 = 3;

  const handleNext4 = () => {
    if (currentIndex4 + itemsToShow4 < comedy.length) {
      setCurrentIndex4(currentIndex4 + itemsToShow4);
    }
  };

  // Function to handle the left button click
  const handlePrev4 = () => {
    if (currentIndex4 - itemsToShow4 >= 0) {
      setCurrentIndex4(currentIndex4 - itemsToShow4);
    }
  };

  const [currentIndex4_1, setCurrentIndex4_1] = useState(0);
  const itemsToShow4_1 = 1;

  const handleNext4_1 = () => {
    if (currentIndex4_1 + itemsToShow4_1 < comedy.length) {
      setCurrentIndex4_1(currentIndex4_1 + itemsToShow4_1);
    }
  };

  // Function to handle the left button click
  const handlePrev4_1 = () => {
    if (currentIndex4_1 - itemsToShow4_1 >= 0) {
      setCurrentIndex4_1(currentIndex4_1 - itemsToShow4_1);
    }
  };




  //Art
  const [currentIndex5, setCurrentIndex5] = useState(0);
  const itemsToShow5 = 3;

  const handleNext5 = () => {
    if (currentIndex5 + itemsToShow5 < comedy.length) {
      setCurrentIndex5(currentIndex5 + itemsToShow5);
    }
  };

  // Function to handle the left button click
  const handlePrev5 = () => {
    if (currentIndex5 - itemsToShow5 >= 0) {
      setCurrentIndex5(currentIndex5 - itemsToShow5);
    }
  };

  const [currentIndex5_1, setCurrentIndex5_1] = useState(0);
  const itemsToShow5_1 = 1;

  const handleNext5_1 = () => {
    if (currentIndex5_1 + itemsToShow5_1 < comedy.length) {
      setCurrentIndex5_1(currentIndex5_1 + itemsToShow5_1);
    }
  };

  // Function to handle the left button click
  const handlePrev5_1 = () => {
    if (currentIndex5_1 - itemsToShow5_1 >= 0) {
      setCurrentIndex5_1(currentIndex5_1 - itemsToShow5_1);
    }
  };


  const [imageShow, setImageShow] = useState(0);
  const itemsToShowBtn = 2;
  const maxImages = 6;
  const handleNextBtn = () => {
    if (imageShow + itemsToShowBtn < maxImages) {
      setImageShow(imageShow + itemsToShowBtn);
    }
  }

  const handlePreviousBtn = () => {
    if (imageShow - itemsToShowBtn >= 0) {
      setImageShow(imageShow - itemsToShowBtn);
    }
  }




  const [dates, setDates] = useState({
    today: '',
    tomorrow: '',
    weekend: '',
  });

  useEffect(() => {
    const today = new Date();

    // Get tomorrow's date
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1); // Adding one day to today

    // Get weekend dates (next Saturday and Sunday)
    const weekendSaturday = new Date();
    const weekendSunday = new Date();
    const daysUntilSaturday = (6 - today.getDay() + 7) % 7; // Calculate days until next Saturday
    weekendSaturday.setDate(today.getDate() + daysUntilSaturday); // Set the date to next Saturday
    weekendSunday.setDate(weekendSaturday.getDate() + 1); // Set the date to the following Sunday

    // Helper function to format date to "D, MMM" for today and tomorrow
    const formatDateWithDay = (date) => {
      const options = { weekday: 'short', month: 'short', day: 'numeric' };
      return date.toLocaleDateString(undefined, options); // Remove the comma after the weekday
    };

    // Helper function to format weekend dates as "D, D MMM - D, D MMM"
    const formatDateForWeekend = (saturdayDate, sundayDate) => {
      const options = { day: 'numeric', month: 'short' };
      const saturday = saturdayDate.toLocaleDateString(undefined, options);
      const sunday = sundayDate.toLocaleDateString(undefined, options);

      return `${saturday} - ${sunday}`;
    };

    setDates({
      today: formatDateWithDay(today),
      tomorrow: formatDateWithDay(tomorrow),
      weekend: formatDateForWeekend(weekendSaturday, weekendSunday),
    });
  }, []);

  // Helper function to format the date as 'November 14'
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'long' }); // "November"
    const year = date.getFullYear().toString().slice(-2); // Get the full year

    return `${month} ${day}, ${year}`;
  };


  const [com, setCom] = useState([]);
  const { SelectedCity } = useSelector((state) => state.city);

  useEffect(() => {
    if (SelectedCity) {
      axios
        .get(`http://localhost:8080/viewall/data?city=${SelectedCity}`) // Assuming your API supports filtering by city
        .then((response) => {
          setComedy(response.data);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });

      axios.get(`http://localhost:8080/viewall/data/music?city=${SelectedCity}`)
        .then(response => {
          setMusic(response.data);
        })
        .catch(error => {
          console.log(error);
        })

      axios.get(`http://localhost:8080/viewall/data/comedy?city=${SelectedCity}`)
        .then(response => {
          setCom(response.data)
        })
        .catch(error => {
          console.log(error);
        })


    } else {
      axios.get('http://localhost:8080/viewall/data')
        .then(response => {
          setComedy(response.data)
        })
        .catch(error => {
          console.log(error);
        })
    }

  }, [SelectedCity])


  const settings = {
    dots: true,
    infinite: filteredComedy.length > 2, // Handle 1-2 images gracefully
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    centerMode: true, // Disable center mode for 1 image
    centerPadding: "0px",
    beforeChange: (current, next) => {
      setHighlighted(next);
    },
    responsive: [
      {
        breakpoint: 1024, // For tablets
        settings: {
          // slidesToShow: filteredComedy.length >= 2 ? 2 : 1,
          slidesToShow:1,
          slidesToScroll: 1,
          centerMode: false,
          variableWidth: false,
          adaptiveHeight: true,
        },
      },
      {
        breakpoint: 600, // For mobile devices
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          centerMode: false,
          variableWidth: false,
          adaptiveHeight: true,
        },
      },
    ],
  };


  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    setRecentlyViewed(storedItems);
  }, []);

  return (
    <div className='w-full h-full overflow-hidden'>

      <style>
        {`
    .slick-prev:before, .slick-next:before {
      display: none; 
    }

    .slick-dots li button:before {
      color: whitesmoke;       
      font-size: 12px;   
      margin-top:5px;
    }

    .slick-dots li.slick-active button:before {
      color: white;         
    }

    .slick-slide {
      display: flex;
      justify-content: center;  /* Center slides */
      align-items: center;      /* Align slides vertically */
    }

    .slick-track {
      display: flex;
    }

    .slick-list {
      overflow: hidden; /* Ensure proper clipping of slides */
    }

    .carousel-container {
      max-width: 100%; /* Ensure responsiveness */
      overflow: hidden;
    }
  `}
      </style>




      <div className='w-full md:h-16 h-14 bg-secondary'>dssd</div>
      <div className='w-full h-12 flex justify-center items-center gap-2 md:pl-0 pl-8 bg-pink-600 text-white'>
        <FaMapMarkerAlt className='md:text-2xl text-xl' />
        <h2 className='md:text-sm text-xs font-medium'>
          Discover More: Explore the Latest Events and Experiences in Your City!
        </h2>
      </div>

      <div className="carousel-container bg-primary md:p-5 p-3" style={{ width: '100%', height: "48vh" }}>
        <Slider {...settings}>
          {filteredComedy.map((card, index) => (
            <Link to={`/eventDetails/${card.id}`} key={card.id}>
              <div className="md:p-4 bg-primary z-10">

                {/* Desktop View */}
                <div className={`bg-white md:block hidden w-[31vw] h-[36vh] shadow-white overflow-hidden rounded-lg cursor-pointer transition-all duration-500 ease-in-out 
                ${highlighted === index ? 'opacity-100 scale-105' : 'opacity-50 scale-95'}`}>
                  <img src={card.image} alt="img error" className='w-full h-full' />
                </div>

                {/* Mobile View */}
                <div className={`bg-white md:hidden block w-full rounded-lg h-72 mb-4 overflow-hidden shadow-white cursor-pointer transition-all duration-500 ease-in-out 
                ${highlighted === index ? 'opacity-100 scale-105' : 'opacity-50 scale-95'}`}>
                  <img src={card.image} alt="img error" className='w-full h-full' />
                </div>
              </div>
            </Link>
          ))}
        </Slider>
      </div>



      <div className='w-full h-full bg-white lg:py-10 lg:pb-14 lg:px-36  px-5'>

        <Link to="/search">
          <div className='w-full md:hidden flex items-center border rounded-lg gap-3 px-3 mt-5 mb-5 md:pl-5'>

            <GoSearch className='text-xl md:text-2xl text-gray-500' />
            <input
              className='w-full py-2.5 md:py-3.5 outline-none placeholder:text-base md:placeholder:text-lg'
              placeholder='Find your next concert, comedy show, cricket...'
            />

          </div>
        </Link>

        {recentlyViewed.length <= 0 ? (
          <div></div>
        ) : (
          <>
            <div className="px-4 lg:px-0">
              {/* Header Section */}
              <div className="w-full h-auto lg:h-24 py-5 flex items-center">
                <div className="w-10 h-10 border border-gray-300 rounded-full flex justify-center items-center">
                  <PiClockCounterClockwiseLight className="text-3xl font-thin" />
                </div>
                <div className="ml-4">
                  <h1 className="text-lg md:text-xl lg:text-2xl font-bold">RECENTLY VIEWED</h1>
                  <p className="text-xs md:text-sm font-medium text-gray-400">
                    Pick up where you left off
                  </p>
                </div>
              </div>

              {/* Recently Viewed Items */}
              <div className="flex gap-2 overflow-x-auto flex-nowrap whitespace-nowrap pl-4 py-2 pb-5">
                {recentlyViewed.map((item) => (
                  <div
                    key={item.id}
                    className="w-40 lg:w-48 h-auto flex-shrink-0 border rounded-xl p-1.5 hover:shadow-lg"
                  >
                    <Link to={`/eventDetails/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-24 md:h-28 lg:h-32 xl:h-24 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                      />
                      <p className="text-sm md:text-base lg:text-base font-semibold mt-2 truncate text-gray-600">
                        {item.title}
                      </p>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}




        {comedy.length <= 0 ? (
          <div></div>
        ) : (
          <>
            <div className="lg:w-full h-auto lg:h-24 py-5 flex justify-between items-center">
              <div className='flex justify-evenly items-center'>
                <div className="w-10 h-10 icon border border-gray-300 rounded-full flex justify-center items-center">
                  <HiOutlineFire className="text-3xl font-thin" />
                </div>
                <h1 className="text-xl ml-2 md:ml-4 lg:text-2xl font-bold font-korolev">TRENDING EVENTS</h1>
              </div>

              <Link to={`/allEvents`}>  <button className='md:px-2 md:py-0.5 rounded-md cursor-pointer hover:shadow-md border border-black md:text-base p-1 text-sm px-2'>View All</button></Link>
            </div>
            <div className='relative w-full flex justify-center items-center'>
              <div className='flex justify-center relative items-center h-[400px] mb-14 w-full overflow-x-auto scrollbar-hide'>
                {/* Display the comedy */}
                <div className='md:flex hidden'>
                  {comedy.slice(currentIndex, currentIndex + itemsToShow).map(card => (
                    <Link to={`trendDetails/${card.id}`} key={card.id}>
                      <div className='h-96 w-[392px] border mx-2 rounded-md cursor-pointer hover:shadow-lg' >
                        <div className='relative'>
                          <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                          <span className='absolute top-2 right-3 object-cover px-2 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>TREND</span>
                        </div>
                        <div className='w-full p-2'>
                          <h1 className='text-xl font-semibold py-2.5'>{card.title}</h1>
                          <p className='flex items-center gap-1 pb-3'><CiCalendar className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>
                            {formatDate(card.date)}
                          </span></p>
                          <p className='flex items-center gap-1 pb-3'><CiLocationOn className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>{card.location} | {card.city}</span></p>
                          <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                            <div className='flex items-center'><LiaRupeeSignSolid className='text-xl font-semibold' />{card.price} ONWARDS</div>
                            <div>| BUY NOW</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className='md:hidden flex flex-col items-center w-full overflow-x-auto scrollbar-hide'>

                  {comedy.slice(currentIndex2, currentIndex2 + itemsToShow2).map(card => (
                    <Link to={`trendDetails/${card.id}`} key={card.id}>
                      <div className='w-[350px] h-auto border mx-2 rounded-md overflow-hidden' >
                        {/* Image */}
                        <div className='relative'>
                          <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                          <span className='absolute top-2 right-3 object-cover px-2 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>TREND</span>
                        </div>
                        {/* Card Content */}
                        <div className='w-full p-4'>
                          {/* Title */}
                          <h1 className='text-lg font-semibold py-2'>{card.title}</h1>

                          {/* Date */}
                          <p className='flex items-center gap-2 pb-2'>
                            <CiCalendar className='text-lg' />
                            <span className='text-xs font-bold text-newtextcolor'>
                              {formatDate(card.date)}
                            </span>
                          </p>

                          {/* Location */}
                          <p className='flex items-center gap-2 pb-2'>
                            <CiLocationOn className='text-lg' />
                            <span className='text-xs font-bold text-newtextcolor'>
                              {card.location} | {card.city}
                            </span>
                          </p>

                          {/* Price and Buy Button */}
                          <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                            <div className='flex items-center'>
                              <LiaRupeeSignSolid className='text-lg' />
                              <span className='text-sm'>{card.price} ONWARDS</span>
                            </div>
                            <div className='text-sm font-semibold cursor-pointer'>
                              | BUY NOW
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}

                </div>

              </div>

              {/* Left button, only shown if currentIndex > 0 */}
              {currentIndex > 0 && comedy.length > 3 && comedy.length > 6 && (
                <button
                  onClick={handlePrev || handlePrev2}
                  className="absolute md:-left-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidLeftArrow />
                </button>
              )}

              {/* Right button */}
              {currentIndex < 6 && comedy.length > 3 && (
                <button
                  onClick={handleNext || handleNext2}
                  disabled={currentIndex + itemsToShow >= comedy.length}
                  className="absolute md:-right-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidRightArrow />
                </button>
              )}

              {/* Left button2, only shown if currentIndex > 0 */}

              {currentIndex2 > 0 && comedy.length > 3 && comedy.length > 6 && (
                <button
                  onClick={handlePrev2}
                  className="absolute -left-4 md:hidden block  top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidLeftArrow />
                </button>
              )}

              {/* Right button 2*/}
              {currentIndex2 < 6 && comedy.length > 3 && (
                <button
                  onClick={handleNext2}
                  disabled={currentIndex + itemsToShow >= comedy.length}
                  className="absolute -right-4 md:hidden block  top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidRightArrow />
                </button>
              )}
            </div>
          </>
        )}



        <div className="lg:w-full h-auto lg:h-24 py-5 flex justify-between items-center">
          <div className='flex justify-evenly items-center'>
            <div className="w-10 h-10 icon border border-gray-300 rounded-full flex justify-center items-center">
              <PiMapPinLine className="text-3xl font-thin" />
            </div>
            <div className='flex flex-col'>
              <h1 className="text-2xl ml-2 lg:ml-4 lg:text-2xl font-bold font-korolev">FIND NEW EXPERIENCES</h1>
              <span className="font-korolev ml-2 lg:ml-4 text-sm text-gray-500 font-medium">Explore. Discover. Make a Plan</span></div>
          </div>
          {/* <Link to={`/comedy`}>  <button className='md:px-2 md:py-0.5 rounded-md cursor-pointer hover:shadow-md border border-black md:text-base p-1 text-sm px-2'>View All</button></Link> */}
        </div>

        <div className='flex items-center gap-5'>

          <div className='grid md:grid-cols-4 grid-cols-2 py-5 gap-5'>

            <Link to={`/comedy`}>
              <div className='border md:w-56 md:h-32 w-48 rounded-md'>
                <img src={comedies} alt="img error" className='w-full h-full rounded-md' />
              </div>
            </Link>

            <Link to={`/music`}>
              <div className='border md:w-56 md:h-32 w-48  rounded-md'>
                <img src={Music} alt="img error" className='w-full h-full rounded-md' />
              </div>
            </Link>

            <Link to={`/allEvents`}>
              <div className='border md:w-56 md:h-32 w-48  rounded-md'>
                <img src={Workshop} alt="img error" className='w-full h-full rounded-md' />
              </div>
            </Link>
            {/* <div className='border w-56 h-32 rounded-md'>
              <img src={img2} alt="img error" className='w-full h-full rounded-md'/>
            </div>
            <div className='border w-56 h-32 rounded-md'>
              <img src={img2} alt="img error" className='w-full h-full rounded-md'/>
            </div> */}

          </div>
        </div>




        <div className="relative w-full h-[80vh] flex justify-end  rounded-3xl overflow-hidden mt-5 mb-7">
          <img src={blue} alt="img error" className='w-full h-full' />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/100 via-transparent to-black/100"></div>
          <div className="absolute inset-0 bg-gradient-to-tl from-black/100 via-transparent to-black/100"></div>
          <div className='absolute w-full h-full md:px-16 px-6 scrollbar-hide'>

            <h1 className='text-white text-xl md:text-2xl font-bold font-korolev md:text-end absolute left-6 md:right-60 top-6 md:top-10'>GRAB YOUR TICKET NOW!</h1>

            <div className='w-full h-full flex flex-col md:flex-row justify-between py-10 md:py-28'>
              <div className='w-full md:w-[450px] md:h-full h-60 text-white py-5 my-4 md:py-48'>
                <h1 className='py-2 text-xl md:text-2xl font-bold'>COMIN CON 2024</h1>
                <p className='py-2 text-sm md:text-base'>The greatest pop-culture extravaganza</p>
                <p className='py-2 text-sm md:text-base'>An epic showcase of comics, cosplay, collectible merch, toys, immersive fan experiences, gaming, and more await. Get Your Tickets!</p>
              </div>


              <div className='flex overflow-x-auto md:overflow-hidden h-full gap-6 md:gap-10 scrollbar-hide whitespace-nowrap md:-ml-0 -ml-10 md:w-[660px]'>
                {comedy.slice(imageShow, imageShow + itemsToShowBtn).map((data, index) => (
                  <Link to={`eventDetails/${data.id}`} key={data.id}>
                    <div key={index} className='md:block hidden w-60 md:w-72 border h-60 md:h-72 rounded-3xl bg-white cursor-pointer'>
                      <img src={data.image} alt="images" className='w-full h-40 rounded-t-3xl' />
                      <div className='pt-5 px-4'>
                        <p className='text-lg font-bold font-korolev'>{data.title}</p>
                        <p className='flex items-center gap-1 py-2'><CiCalendar className='text-lg font-semibold text-cyan-500' /> <span className='text-sm font-bold text-newtextcolor'>{formatDate(data.date)}</span></p>
                        <p className='flex items-center gap-1 '><CiLocationOn className='text-lg font-semibold text-cyan-500' /> <span className='text-sm font-bold text-newtextcolor'>{data.location} | {data.city}</span></p>
                      </div>
                    </div>
                  </Link>
                ))}

                {comedy.slice(0, 6).map((data, index) => (
                  <Link to={`eventDetails/${data.id}`} key={data.id}>
                    <div key={index} className='md:hidden block w-60 md:w-72 border h-72 md:h-72 rounded-3xl bg-white cursor-pointer'>
                      <img src={data.image} alt="images" className='w-full h-40 rounded-t-3xl' />
                      <div className='pt-5 px-4'>
                        <p className='text-lg font-bold font-korolev'>{data.title}</p>
                        <p className='flex items-center gap-1 py-2'><CiCalendar className='text-lg font-semibold text-cyan-500' /> <span className='text-sm font-bold text-newtextcolor'>{formatDate(data.date)}</span></p>
                        <p className='flex items-center gap-1 '><CiLocationOn className='text-lg font-semibold text-cyan-500' /> <span className='text-sm font-bold text-newtextcolor'>{data.location} | {data.city}</span></p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {imageShow >= 0 && (
              <div>
                <button
                  onClick={handlePreviousBtn}
                  className="md:block hidden absolute bottom-20 right-[40%] text-3xl p-1 rounded-xl bg-white text-gray-800"
                >
                  <IoIosArrowBack />
                </button>
              </div>
            )}

            <div className="md:flex hidden absolute bottom-24 right-[28%] gap-2">
              {Array.from({ length: Math.ceil(maxImages / itemsToShowBtn) }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-8 p-0.5 rounded-full ${idx === Math.floor(imageShow / itemsToShowBtn) ? 'bg-sky-500' : 'bg-gray-400'}`}
                />
              ))}
            </div>

            {imageShow + itemsToShowBtn <= maxImages && (
              <div>
                <button
                  onClick={handleNextBtn}
                  className="md:block hidden absolute bottom-20 right-[22%] text-3xl p-1 rounded-xl bg-white text-gray-800"
                >
                  <IoIosArrowForward />
                </button>
              </div>
            )}
          </div>

        </div>




        {/*Music Events*/}
        {music.length <= 0 ? (
          <div></div>
        ) : (
          <>
            <div className="lg:w-full h-auto lg:h-24 py-5 flex justify-between items-center">
              <div className='flex justify-evenly items-center'>
                <div className="w-10 h-10 icon border border-gray-300 rounded-full flex justify-center items-center">
                  <IoMusicalNotesOutline className="text-3xl font-thin" />
                </div>
                <h1 className="text-2xl ml-2 md:ml-4 lg:text-2xl font-bold font-korolev">MUSIC</h1>
              </div>

              <Link to={`/music`}>  <button className='md:px-2 md:py-0.5 rounded-md cursor-pointer hover:shadow-md border border-black md:text-base p-1 text-sm px-2'>View All</button></Link>
            </div>


            <div className='relative w-full flex justify-start items-center'>
              <div className='flex justify-start relative items-center h-[400px] mb-14 w-full overflow-x-auto scrollbar-hide'>

                <div className='md:flex hidden'>
                  {music.slice(currentIndex3, currentIndex3 + itemsToShow3).map(card => (
                    <Link to={`/musicDetails/${card.id}`} key={card.id}>
                      <div className='h-96 w-[392px] border mx-2 rounded-md cursor-pointer hover:shadow-lg'>
                        <div className='relative'>
                          <img src={card.image} alt="img" className='w-[400px] h-52 rounded-t-md' />
                          <span className='absolute top-2 right-2 px-3 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>MUSIC</span>
                        </div>
                        <div className='w-full p-2'>
                          <h1 className='text-xl font-semibold py-2.5'>{card.title}</h1>
                          <p className='flex items-center gap-1 pb-3'><CiCalendar className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>{formatDate(card.date)}</span></p>
                          <p className='flex items-center gap-1 pb-3'><CiLocationOn className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>{card.location} | {card.city}</span></p>
                          <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                            <div className='flex items-center'><LiaRupeeSignSolid className='text-xl font-semibold' />{card.price} ONWARDS</div>
                            <div>| BUY NOW</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className='md:hidden flex flex-col items-center w-full overflow-x-auto scrollbar-hide'>
                  {music.slice(currentIndex3_1, currentIndex3_1 + itemsToShow3_1).map(card => (
                    <Link to={`/musicDetails/${card.id}`} key={card.id}>
                      <div className='w-[350px] h-auto border mx-2 rounded-md overflow-hidden'>

                        <div className='relative'>
                          <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                          <span className='absolute top-2 right-2 px-3 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>MUSIC</span>
                        </div>

                        <div className='w-full p-4'>
                          <h1 className='text-lg font-semibold py-2'>{card.title}</h1>

                          <p className='flex items-center gap-2 pb-2'>
                            <CiCalendar className='text-lg' />
                            <span className='text-xs font-bold text-newtextcolor'>
                              {formatDate(card.date)}
                            </span>
                          </p>

                          <p className='flex items-center gap-2 pb-2'>
                            <CiLocationOn className='text-lg' />
                            <span className='text-xs font-bold text-newtextcolor'>
                              {card.location} | {card.city}
                            </span>
                          </p>

                          <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                            <div className='flex items-center'>
                              <LiaRupeeSignSolid className='text-lg' />
                              <span className='text-sm'>{card.price} ONWARDS</span>
                            </div>
                            <div className='text-sm font-semibold cursor-pointer'>
                              | BUY NOW
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

              </div>

              {currentIndex3 > 0 && music.length > 3 && (
                <button
                  onClick={handlePrev3}
                  className="absolute md:-left-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidLeftArrow />
                </button>
              )}

              {currentIndex3 < 6 && music.length > 3 && (
                <button
                  onClick={handleNext3}
                  disabled={currentIndex3 + itemsToShow3 >= comedy.length}
                  className="absolute md:-right-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidRightArrow />
                </button>
              )}

              {/* Left button2, only shown if currentIndex > 0 */}

              {currentIndex3_1 > 0 && music.length > 3 && music.length > 6 && (
                <button
                  onClick={handlePrev3_1}
                  className="absolute -left-4 md:hidden block  top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidLeftArrow />
                </button>
              )}

              {/* Right button 2*/}
              {currentIndex3_1 < 6 && music.length > 3 && (
                <button
                  onClick={handleNext3_1}
                  disabled={currentIndex3_1 + itemsToShow3_1 >= comedy.length}
                  className="absolute -right-4 md:hidden block  top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidRightArrow />
                </button>
              )}
            </div>
          </>
        )}



        {/*Comedy Events*/}
        {com.length <= 0 ? (
          <div></div>
        ) : (
          <>
            <div className="lg:w-full h-auto lg:h-24 py-5 flex justify-between items-center">
              <div className='flex justify-evenly items-center'>
                <div className="w-10 h-10 icon border border-gray-300 rounded-full flex justify-center items-center">
                  <LiaLaughSquint className="text-3xl font-thin" />
                </div>
                <h1 className="text-2xl ml-2 lg:ml-4 lg:text-2xl font-bold font-korolev">COMEDY</h1>
              </div>

              <Link to={`/comedy`}>  <button className='md:px-2 md:py-0.5 rounded-md cursor-pointer hover:shadow-md border border-black md:text-base p-1 text-sm px-2'>View All</button></Link>
            </div>
            <div className='relative w-full flex justify-start items-center'>
              <div className='flex justify-start relative items-center h-[400px] mb-14 w-full overflow-x-auto scrollbar-hide'>

                <div className='md:flex hidden'>
                  {com.slice(currentIndex4, currentIndex4 + itemsToShow4).map(card => (
                    // console.log(index),
                    <Link to={`/comedyDetails/${card.id}`} key={card.id}>
                      <div className='h-96 w-[392px] border mx-2 rounded-md cursor-pointer hover:shadow-lg' >
                        <div className='relative'>
                          <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                          <span className='absolute top-2 right-2 px-3 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>COMEDY</span>
                        </div>
                        <div className='w-full p-2'>
                          <h1 className='text-xl font-semibold py-2.5'>{card.title}</h1>
                          <p className='flex items-center gap-1 pb-3'><CiCalendar className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>{formatDate(card.date)}</span></p>
                          <p className='flex items-center gap-1 pb-3'><CiLocationOn className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>{card.location} | {card.city}</span></p>
                          <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                            <div className='flex items-center'><LiaRupeeSignSolid className='text-xl font-semibold' />{card.price} ONWARDS</div>
                            <div>| BUY NOW</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className='md:hidden flex flex-col items-center w-full overflow-x-auto scrollbar-hide'>
                  {com.slice(currentIndex4_1, currentIndex4_1 + itemsToShow4_1).map(card => (
                    <Link to={`/comedyDetails/${card.id}`} key={card.id}>
                      <div className='w-[350px] h-auto border mx-2 rounded-md overflow-hidden'>
                        {/* Image */}
                        <div className='relative'>
                          <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                          <span className='absolute top-2 right-3 object-cover px-2 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>COMEDY</span>
                        </div>

                        {/* Card Content */}
                        <div className='w-full p-4'>
                          {/* Title */}
                          <h1 className='text-lg font-semibold py-2'>{card.title}</h1>

                          {/* Date */}
                          <p className='flex items-center gap-2 pb-2'>
                            <CiCalendar className='text-lg' />
                            <span className='text-xs font-bold text-newtextcolor'>
                              {formatDate(card.date)}
                            </span>
                          </p>

                          {/* Location */}
                          <p className='flex items-center gap-2 pb-2'>
                            <CiLocationOn className='text-lg' />
                            <span className='text-xs font-bold text-newtextcolor'>
                              {card.location} | {card.city}
                            </span>
                          </p>

                          {/* Price and Buy Button */}
                          <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                            <div className='flex items-center'>
                              <LiaRupeeSignSolid className='text-lg' />
                              <span className='text-sm'>{card.price} ONWARDS</span>
                            </div>
                            <div className='text-sm font-semibold cursor-pointer'>
                              | BUY NOW
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}

                </div>

              </div>

              {/* Left button, only shown if currentIndex > 0 and comedy.length > 3 */}
              {currentIndex4 > 0 && com.length > 3 && com.length > 6 && (
                <button
                  onClick={handlePrev4}
                  className="absolute md:-left-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidLeftArrow />
                </button>
              )}

              {/* Right button, only shown if comedy.length > 3 */}
              {currentIndex4 < 6 && com.length > 3 && (
                <button
                  onClick={handleNext4}
                  disabled={currentIndex4 + itemsToShow4 >= comedy.length}
                  className="absolute md:-right-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidRightArrow />
                </button>
              )}

              {/* Left button for mobile, only shown if currentIndex > 0 and comedy.length > 3 */}
              {currentIndex4_1 > 0 && com.length > 3 && com.length > 6 && (
                <button
                  onClick={handlePrev4_1}
                  className="absolute -left-4 md:hidden block top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidLeftArrow />
                </button>
              )}

              {/* Right button for mobile, only shown if comedy.length > 3 */}
              {currentIndex4_1 < 6 && com.length > 3 && (
                <button
                  onClick={handleNext4_1}
                  disabled={currentIndex4_1 + itemsToShow4_1 >= comedy.length}
                  className="absolute -right-4 md:hidden block top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
                >
                  <BiSolidRightArrow />
                </button>
              )}

            </div>
          </>
        )}



        {/* Art */}
        {/* <div className="lg:w-full h-auto lg:h-24 py-5 flex justify-between items-center">
          <div className='flex justify-evenly items-center'>
            <div className="w-10 h-10 icon border border-gray-300 rounded-full flex justify-center items-center">
              <GiPaperCrane className="text-3xl font-thin" />
            </div>
            <h1 className="text-xl ml-4 lg:text-xl font-korolev font-bold">Art</h1>
          </div>
          <Link to={`/art`}>  <button className='md:px-2 md:py-0.5 rounded-md cursor-pointer hover:shadow-md border border-black md:text-base p-1 text-sm px-2'>View All</button></Link>
        </div>
        <div className='relative w-full flex justify-center items-center'>
          <div className='flex justify-center relative items-center h-[400px] mb-14 w-full overflow-x-auto scrollbar-hide'>

            <div className='md:flex hidden'>
              {comedy.slice(currentIndex5, currentIndex5 + itemsToShow5).map(card => (

                <Link to={`/eventDetails/${card.id}`} key={card.id}>
                  <div className='h-96 w-[392px] border mx-2 rounded-md cursor-pointer hover:shadow-lg' >
                    <div className='relative'>
                      <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                      <span className='absolute top-2 right-2 px-3 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>Art</span>
                    </div>
                    <div className='w-full p-2'>
                      <h1 className='text-xl font-semibold py-2.5'>{card.name}</h1>
                      <p className='flex items-center gap-1 pb-3'><CiCalendar className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>{card.Date}</span></p>
                      <p className='flex items-center gap-1 pb-3'><CiLocationOn className='text-xl font-semibold' /> <span className='text-sm font-bold text-newtextcolor'>{card.Location}</span></p>
                      <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                        <div className='flex items-center'><LiaRupeeSignSolid className='text-xl font-semibold' />{card.Price} ONWARDS</div>
                        <div>| BUY NOW</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className='md:hidden flex flex-col items-center w-full overflow-x-auto scrollbar-hide'>
              {comedy.slice(currentIndex5_1, currentIndex5_1 + itemsToShow5_1).map(card => (
                <Link to={`/eventDetails/${card.id}`} key={card.id}>
                  <div className='w-[350px] h-auto border mx-2 rounded-md overflow-hidden'>
                    <div className='relative'>
                      <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                      <span className='absolute top-2 right-3 object-cover px-2 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>COMEDY</span>
                    </div>

                    <div className='w-full p-4'>
                      <h1 className='text-lg font-semibold py-2'>{card.name}</h1>

                      <p className='flex items-center gap-2 pb-2'>
                        <CiCalendar className='text-lg' />
                        <span className='text-xs font-bold text-newtextcolor'>
                          {card.Date}
                        </span>
                      </p>

                      <p className='flex items-center gap-2 pb-2'>
                        <CiLocationOn className='text-lg' />
                        <span className='text-xs font-bold text-newtextcolor'>
                          {card.Location}
                        </span>
                      </p>

                      <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                        <div className='flex items-center'>
                          <LiaRupeeSignSolid className='text-lg' />
                          <span className='text-sm'>{card.Price} ONWARDS</span>
                        </div>
                        <div className='text-sm font-semibold cursor-pointer'>
                          | BUY NOW
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}

            </div>

          </div>

          {currentIndex5 > 0 && (
            <button
              onClick={handlePrev5}
              className="absolute md:-left-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
            >
              <BiSolidLeftArrow />
            </button>
          )}

          {currentIndex5 < 6 && (
            <button
              onClick={handleNext5}
              disabled={currentIndex5 + itemsToShow5 >= comedy.length}
              className="absolute md:-right-10 md:block hidden top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
            >
              <BiSolidRightArrow />
            </button>
          )}


          {currentIndex5_1 > 0 && (
            <button
              onClick={handlePrev5_1}
              className="absolute -left-4 md:hidden block  top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
            >
              <BiSolidLeftArrow />
            </button>
          )}

          {currentIndex5_1 < 6 && (
            <button
              onClick={handleNext5_1}
              disabled={currentIndex5_1 + itemsToShow5_1 >= comedy.length}
              className="absolute -right-4 md:hidden block  top-1/2 transform -translate-y-1/2 text-3xl text-sky-500 rounded-full z-10"
            >
              <BiSolidRightArrow />
            </button>
          )}
        </div> */}

        {/* <div className="lg:w-full h-auto lg:h-24 py-5 flex justify-between items-center">
          <div className='flex justify-evenly items-center'>
            <div className="w-10 h-10 icon border border-gray-300 rounded-full flex justify-center items-center">
              <CiCalendar className="text-3xl font-thin" />
            </div>
            <h1 className="text-xl ml-4 lg:text-xl font-korolev font-bold">EVENTS THIS WEEK</h1>
          </div>

        </div>

        <div className='w-full flex flex-wrap gap-4 justify-center md:justify-start'>

          <Link to={`allEvents`}>
            <div className='w-full sm:w-56 h-24 rounded-md border flex flex-col p-2 px-2.5 hover:border-cyan-600 cursor-pointer' >
              <p className='text-3xl font-bold text-sky-500'>Today</p>
              <span className='text-newtextcolor'>{dates.today}</span>
            </div>
          </Link>


          <Link>
            <div className='w-full sm:w-56 h-24 border rounded-md p-2 px-2.5 hover:border-cyan-600 cursor-pointer'>
              <p className='text-3xl font-bold text-sky-500'>Tomorrow</p>
              <span className='text-newtextcolor'>{dates.tomorrow}</span>
            </div>
          </Link>


          <Link>
            <div className='w-full sm:w-56 h-24 border rounded-md p-2 px-2.5 hover:border-cyan-600 cursor-pointer'>
              <p className='text-3xl font-bold text-sky-500'>Weekend</p>
              <span className='text-newtextcolor'>{dates.weekend}</span>
            </div>
          </Link>

        </div> */}
      </div>
    </div>
  );
};

export default Home;
