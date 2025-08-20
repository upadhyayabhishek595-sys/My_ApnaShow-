import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CiCalendar } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { Link } from 'react-router-dom';
import { BiSolidRightArrow } from "react-icons/bi";
import { BiSolidLeftArrow } from "react-icons/bi";
import Slider from "react-slick";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { useSelector } from 'react-redux';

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
            className={`${className} bg-white w-14 h-10 flex justify-center hover:bg-white hover:opacity-85 items-center z-20 rounded-l-full text-center overflow-hidden`}
            style={{ ...style, right: "-35px" }} // Custom positioning
            onClick={onClick}
        >
            <div className='ml-3 text-primary' style={{ fontSize: '24px', cursor: 'pointer', marginTop: '8px' }}><IoIosArrowForward /></div>
        </div>
    );
};

const Music = () => {

    const [comedy, setComedy] = useState([]);
    const [count, setCount] = useState(0); // Initialize count state
    const [comdata, setcomedyData] = useState([]);
    const [highlighted, setHighlighted] = useState(0);  // Track current highlighted slide
    const [currentPage, setCurrentPage] = useState(1); // For pagination
    const productsPerPage = 9;
    const [musicData, setMusicData] = useState([]);
    const [artData, setartData] = useState([]);
    const [dramaData, setdramaData] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]); // For storing filtered products
    const [filterType, setFilterType] = useState('All');
    const filteredComedy = comedy.slice(0, 10);  // Limit to 10 slides
   
    const { SelectedCity } = useSelector((state) => state.city); // Get the selected city from global state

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
            const fetchedData = response.data;
            setMusicData(fetchedData);
            setFilteredProducts(fetchedData); 
          })
          .catch(error => {
            console.log(error);
          })
  
          axios.get(`http://localhost:8080/viewall/data/comedy?city=${SelectedCity}`)
          .then(response => {
            setcomedyData(response.data)
          })
          .catch(error => {
            console.log(error);
          })
  
  
      }else{
        axios.get('http://localhost:8080/viewall/data/music')
        .then(response => {
          setComedy(response.data)
        })
        .catch(error => {
          console.log(error);
        })
      }
      
    },[SelectedCity])

    useEffect(() => {
        if (filteredProducts.length >= 0) {
            let intervalId = null;
            let currentCount = 0;

            intervalId = setInterval(() => {
                if (currentCount <= filteredProducts.length) {
                    setCount(currentCount);
                    currentCount += 1;
                } else {
                    clearInterval(intervalId);
                }
            }, 10);

            return () => clearInterval(intervalId);
        }
    }, [filteredProducts.length]);


    const todayDate = new Date().toISOString().slice(0, 10); // Get today’s date in 'YYYY-MM-DD' format
    const tomorrowDate = new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().slice(0, 10);

    const isWeekend = date => {
        const day = new Date(date).getDay();
        return day === 6 || day === 0; // 6 = Saturday, 0 = Sunday
    };

    const filterTodayProducts = () => {
        const todayEvents = musicData.filter(event => event.date === todayDate);
        // const filtered = comedy.filter(product => product.Date === today);
        setFilteredProducts(todayEvents);
        setFilterType('Today');
    };

    const filterTomorrowProducts = () => {
        const tomorrowEvents = musicData.filter(event => event.date === tomorrowDate);
        setFilteredProducts(tomorrowEvents);
        setFilterType('Tomorrow');
    };

    const filterWeekendProducts = () => {
        const weekendEvents = musicData.filter(event => isWeekend(event.date));
        setFilteredProducts(weekendEvents);
        setFilterType('Weekend');
    };

    // Show all products again
    const showAllProducts = () => {
        setFilteredProducts(musicData);
        setFilterType('All');
    };

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
    const handlePrevious = () => currentPage > 1 && setCurrentPage(prevPage => prevPage - 1);
    const handleNext = () => currentPage < totalPages && setCurrentPage(prevPage => prevPage + 1);

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        centerMode: true,            // Keep center mode for desktop
        centerPadding: '0px',
        beforeChange: (current, next) => {
            setHighlighted(next);      // Update highlighted slide
        },
        responsive: [
            {
                breakpoint: 1024,        // For tablets/smaller screens
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    centerMode: false,     // Disable center mode for smaller screens
                },
            },
            {
                breakpoint: 600,         // For mobile devices
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: false,
                },
            },
        ],
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'long' }); // "November"
        const year = date.getFullYear(); // Get the full year
      
        return `${month} ${day},  ${year}`;
      };
      

    return (
        <>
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
        `}
                </style>
                <div className='w-full md:h-16 h-14 flex justify-center items-center bg-red-600'>
                    <p>lorem1000s</p>
                </div>

                {/* <div className="carousel-container bg-primary md:p-5 p-3" style={{ width: '100%', height: "48vh" }}>
                    <Slider {...settings}>
                        {filteredComedy.map((card, index) => (
                            <Link to={`/sliderDetails/${card.id}`} key={card.id}>
                                <div className="md:p-4 bg-primary z-10">

                                    <div className={`bg-white md:block hidden w-[31vw] h-[36vh] shadow-white overflow-hidden rounded-lg cursor-pointer transition-all duration-500 ease-in-out 
                ${highlighted === index ? 'opacity-100 scale-105' : 'opacity-50 scale-95'}`}>
                                        <img src={card.image} alt="img error" className='w-full h-full' />
                                    </div>

                                    <div className={`bg-white md:hidden block w-full rounded-lg h-72 mb-4 overflow-hidden shadow-white cursor-pointer transition-all duration-500 ease-in-out 
                ${highlighted === index ? 'opacity-100 scale-105' : 'opacity-50 scale-95'}`}>
                                        <img src={card.image} alt="img error" className='w-full h-full' />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </Slider>
                </div> */}

                <div className='w-full  md:px-16 lg:px-36  lg:py-14 flex flex-col lg:flex-col gap-8'>
                    <div className='w-full flex justify-center items-center pt-4'>
                        <h1 className='text-3xl text-sky-500 font-bold font-korolev'>All Music <span className='text-third font-korolev font-normal'>({count})</span></h1>
                    </div>
                    <div className='flex justify-center items-center gap-2'>
                        <p className='text-lg text-gray-400'>TIME: </p>
                        <div className={`rounded-full cursor-pointer px-4 py-2 ${filterType === 'All' ? 'bg-red-600 text-white' : 'border border-newcolor'} p-2 px-4`} onClick={showAllProducts}>All</div>
                        <div className={`rounded-full cursor-pointer px-4 py-2 ${filterType === 'Today' ? 'bg-red-600 text-white' : 'border border-newcolor'} p-2 px-4`} onClick={filterTodayProducts}>
                            Today
                        </div>
                        <div className={`rounded-full cursor-pointer px-4 py-2 ${filterType === 'Tomorrow' ? 'bg-red-600 text-white' : 'border border-newcolor'} p-2 px-4`} onClick={filterTomorrowProducts}>Tomorrow</div>
                        <div className={`rounded-full cursor-pointer px-4 py-2 ${filterType === 'Weekend' ? 'bg-red-600 text-white' : 'border border-newcolor'} p-2 px-4`} onClick={filterWeekendProducts}>Weekend</div>
                    </div>


                    <div className='w-full flex justify-center px-4 sm:px-6 lg:px-8'>
                        <div className='w-full md:w-3/4 overflow-x-auto flex justify-start md:justify-center items-center gap-2 pb-2 scroll-smooth scrollbar-hide'>
                            <p className='text-base md:text-lg text-gray-400 whitespace-nowrap'>GENRE:</p>
                            <Link to="/allEvents"><div className='rounded-full cursor-pointer px-4 py-2 border border-newcolor whitespace-nowrap'>All Events</div>
                            </Link>
                            <Link to='/music'>
                                <div className='rounded-full cursor-pointer  bg-red-600 text-white p-2 px-4 text-sm md:text-base whitespace-nowrap'>
                                    Music <span className='text-white font-korolev font-normal'>({musicData.length})</span>
                                </div>
                            </Link>

                            <Link to='/comedy'>
                                <div className='rounded-full cursor-pointer border border-newcolor p-2 px-4 text-sm md:text-base whitespace-nowrap'>
                                    Comedy <span className='text-third font-korolev font-normal'>({comdata.length})</span>
                                </div>
                            </Link>
                            {/* <Link to='/art'>
                <div className='rounded-full cursor-pointer border border-newcolor p-2 px-4 text-sm md:text-base whitespace-nowrap'>
                    Art <span className='text-third font-korolev font-normal'>(15)</span>
                </div>
                </Link>
                <Link to='/Drama'>
                <div className='rounded-full cursor-pointer border border-newcolor p-2 px-4 text-sm md:text-base whitespace-nowrap'>
                    Drama <span className='text-third font-korolev font-normal'>(15)</span>
                </div> 
                </Link>                       */}
                        </div>
                    </div>




                    <div className='relative w-full h-full flex flex-col justify-center items-center'>
                        <div className='w-full h-full flex flex-col justify-center items-center mb-14'>
                            {/* Desktop view: 3-column grid layout */}
                            
                            {currentProducts.length === 0 ? (
                                <div className="hidden md:block h-screen text-center text-xl font-semibold text-red-600 mt-10 ">
                                    No show on this date
                                </div>
                            ) : (
                            <div className='hidden md:grid grid-cols-3 gap-4 w-full h-full relative'>
                                {currentProducts.map((card, index) => (
                                    <Link to={`/musicDetails/${card.id}`} key={index}> {/* fallback to using index */}
                                        <div className='h-96 w-[392px] border mx-2 rounded-md cursor-pointer hover:shadow-lg'>
                                            <div className='relative'>
                                                <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                                                <span className='absolute top-2 right-2 px-3 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>Music</span>
                                            </div>
                                            <div className='w-full p-2'>
                                                <h1 className='text-xl font-semibold py-2.5'>{card.title}</h1>
                                                <p className='flex items-center gap-1 pb-3'>
                                                    <CiCalendar className='text-xl font-semibold' />
                                                    <span className='text-sm font-bold text-newtextcolor'>{formatDate(card.date)}</span>
                                                </p>
                                                <p className='flex items-center gap-1 pb-3'>
                                                    <CiLocationOn className='text-xl font-semibold' />
                                                    <span className='text-sm font-bold text-newtextcolor'>{card.location} | {card.city}</span>
                                                </p>
                                                <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                                                    <div className='flex items-center'>
                                                        <LiaRupeeSignSolid className='text-xl font-semibold' />
                                                        {card.price} ONWARDS
                                                    </div>
                                                    <div>| BUY NOW</div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                            )}

                            {/* Mobile view: horizontal scroll */}
                            {currentProducts.length === 0 ? (
                                <div className="block md:hidden h-screen text-center text-xl font-semibold text-red-600 mt-10 ">
                                    No show on this date
                                </div>
                            ) : (
                            <div className='md:hidden flex flex-col items-center w-full overflow-x-auto scrollbar-hide'>
                                {currentProducts.map((card, index) => (
                                    <Link to={`/musicDetails/${card.id}`} key={index}> {/* fallback to using index */}
                                        <div className='w-[350px] h-auto border mx-2 rounded-md overflow-hidden mb-7'>
                                            <div className='relative'>
                                                <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                                                <span className='absolute top-2 right-3 object-cover px-2 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>Music</span>
                                            </div>
                                            <div className='w-full p-4'>
                                                <h1 className='text-lg font-semibold py-2'>{card.title}</h1>
                                                <p className='flex items-center gap-2 pb-2'>
                                                    <CiCalendar className='text-lg' />
                                                    <span className='text-xs font-bold text-newtextcolor'>{formatDate(card.date)}</span>
                                                </p>
                                                <p className='flex items-center gap-2 pb-2'>
                                                    <CiLocationOn className='text-lg' />
                                                    <span className='text-xs font-bold text-newtextcolor'>{card.location},{card.city}</span>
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
                            )}


                   {currentProducts.length === 0 ? (
                                <div></div>
                            ) : (
                            <div className='flex justify-center mt-4'>
                                {/* Conditionally render Previous Button */}
                                {currentPage > 1 && (
                                    <button
                                        className='mx-1 px-3 py-1 rounded text-2xl text-rose-600'
                                        onClick={handlePrevious}
                                    >
                                        <BiSolidLeftArrow />
                                    </button>
                                )}

                                {/* Page Numbers */}
                                {Array.from({ length: totalPages }, (_, index) => (
                                    <button
                                        key={index}
                                        className={`mx-1 px-3 py-1 rounded ${index + 1 === currentPage ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                        onClick={() => handlePageChange(index + 1)}
                                    >
                                        {index + 1}
                                    </button>
                                ))}

                                {/* Next Button */}
                                <button
                                    className='mx-1 px-3 py-1 rounded text-2xl text-rose-600'
                                    disabled={currentPage === totalPages}
                                    onClick={handleNext}
                                >
                                    <BiSolidRightArrow />
                                </button>
                            </div>
                            )}
                        </div>
                    </div>



                    {/* <div className='w-full h-screen bg-offwhite'>
                <div className='w-96 h-96'>

                </div>
        </div> */}



                </div>


            </div>
        </>
    )
}

export default Music
