import React, { useEffect, useState } from 'react';

import axios from 'axios';
import { CiCalendar } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { LiaRupeeSignSolid } from "react-icons/lia";
import { Link } from 'react-router-dom';
import Slider from "react-slick";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { BiSolidRightArrow } from "react-icons/bi";
import { BiSolidLeftArrow } from "react-icons/bi";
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


const Drama = () => {

    const [highlighted, setHighlighted] = useState(0);  // Track current highlighted slide

    const allData = [
        'https://667b881abd627f0dcc92e8e4.mockapi.io/EcommerceAPI',
        // 'https://667b881abd627f0dcc92e8e4.mockapi.io/EcommerceAPI',
    ]

    const [comedy, setComedy] = useState([]);
    const [count, setCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(1); // For pagination
    const productsPerPage = 9;
    const [musicData, setMusicData] = useState([]);
    const [comedyData, setcomedyData] = useState([]);
    const [artData, setartData] = useState([]);
    const [dramaData, setdramaData] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]); // For storing filtered products
    const [filterType, setFilterType] = useState('All');
    const filteredComedy = comedy.slice(0, 10);  // Limit to 10 slides

    useEffect(() => {
        axios.all(allData.map(prod => axios.get(prod)))
            .then(response => {
                const combinedProducts = response.flatMap(response => response.data);
                setComedy(combinedProducts);
                setFilteredProducts(combinedProducts); // Initially show all products

            })
            .catch(error => {
                console.log(error);
            })

        // Comedy
        axios.get('https://667b881abd627f0dcc92e8e4.mockapi.io/EcommerceAPI')
            .then(response => {
                setMusicData(response.data); // Set the products array
            })
            .catch(error => {
                console.log(error);
            });

        axios.get('https://667b881abd627f0dcc92e8e4.mockapi.io/EcommerceAPI')
            .then(response => {
                setcomedyData(response.data); // Set the products array
            })
            .catch(error => {
                console.log(error);
            });

        axios.get('https://667b881abd627f0dcc92e8e4.mockapi.io/EcommerceAPI')
            .then(response => {
                setartData(response.data); // Set the products array
            })
            .catch(error => {
                console.log(error);
            });

        axios.get('https://667b881abd627f0dcc92e8e4.mockapi.io/EcommerceAPI')
            .then(response => {
                setdramaData(response.data); // Set the products array
            })
            .catch(error => {
                console.log(error);
            });
    }, []);



    useEffect(() => {
        if (comedy.length > 0) {
            let intervalId = null;
            let currentCount = 0;

            intervalId = setInterval(() => {
                if (currentCount <= comedy.length) {
                    setCount(currentCount);
                    currentCount += 1;
                } else {
                    clearInterval(intervalId); // Stop the interval when the count reaches the length of comedy
                }
            }, 10); // Adjust interval duration (in ms) as needed

            return () => clearInterval(intervalId); // Clean up on component unmount
        }
    }, [comedy.length]);

    const filterTodayProducts = () => {
        const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
        const filtered = comedy.filter(product => product.Date === today);
        setFilteredProducts(filtered);
        setFilterType('Today');
    };

    // Show all products again
    const showAllProducts = () => {
        setFilteredProducts(comedy);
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

            <div className="carousel-container bg-primary md:p-5 p-3" style={{ width: '100%', height: "48vh" }}>
                <Slider {...settings}>
                    {filteredComedy.map((card, index) => (
                        <Link to={`/sliderDetails/${card.id}`} key={card.id}>
                            <div className="md:p-4 bg-primary z-10">

                                {/* Desktop View */}
                                <div className={`bg-white md:block hidden w-[31vw] h-[36vh]  shadow-white overflow-hidden rounded-lg cursor-pointer transition-all duration-500 ease-in-out 
                ${highlighted === index ? 'opacity-100 scale-105' : 'opacity-50 scale-95'}`}>
                                    <img src={card.image} alt="img error" className='w-full h-full rounded-lg' />
                                </div>

                                {/* Mobile View */}
                                <div className={`bg-white md:hidden block w-full h-72 mb-4 overflow-hidden shadow-white cursor-pointer transition-all duration-500 ease-in-out rounded-lg
                ${highlighted === index ? 'opacity-100 scale-105 ' : 'opacity-50 scale-95'}`}>
                                    <img src={card.image} alt="img error" className='w-full h-full rounded-lg' />
                                </div>
                            </div>
                        </Link>
                    ))}
                </Slider>
            </div>

            <div className='w-full  md:px-16 lg:px-36  lg:py-20 flex flex-col lg:flex-col gap-8'>
                <div className='w-full flex justify-center items-center pt-4'>
                    <h1 className='text-3xl text-sky-500 font-bold font-korolev'>All Drama <span className='text-third font-korolev font-normal'>({count})</span></h1>
                </div>
                <div className='flex justify-center items-center gap-2'>
                    <p className='text-lg text-gray-400'>TIME: </p>
                    <div className={`rounded-full cursor-pointer px-4 py-2 ${filterType === 'All' ? 'bg-red-600 text-white' : 'border border-newcolor'} p-2 px-4`} onClick={showAllProducts}>
                        All
                    </div>
                    <div className={`rounded-full cursor-pointer px-4 py-2 ${filterType === 'Today' ? 'bg-red-600 text-white' : 'border border-newcolor'} p-2 px-4`} onClick={filterTodayProducts}>
                        Today
                    </div>
                    <div className='rounded-full cursor-pointer border border-newcolor p-2 px-4'>Tomorrow</div>
                    <div className='rounded-full cursor-pointer border border-newcolor p-2 px-4'>Weekend</div>
                </div>


                <div className='w-full flex justify-center px-4 sm:px-6 lg:px-8'>
                    <div className='w-full md:w-3/4 overflow-x-auto flex justify-start md:justify-center items-center gap-2 pb-2 scroll-smooth scrollbar-hide'>
                        <p className='text-base md:text-lg text-gray-400 whitespace-nowrap'>GENRE:</p>

                        <Link to='/viewall'>
                            <div className='rounded-full cursor-pointer px-4 py-2 border border-newcolor whitespace-nowrap'>All Events</div>
                        </Link>

                        <Link to='/music'>
                            <div className='rounded-full cursor-pointer border border-newcolor  p-2 px-4 text-sm md:text-base whitespace-nowrap'>Music <span className=' font-korolev font-normal'>({musicData.length})</span></div>
                        </Link>

                        <Link to='/comedy'>
                            <div className='rounded-full cursor-pointer border border-newcolor  p-2 px-4 text-sm md:text-base whitespace-nowrap'>Comedy <span className=' font-korolev font-normal'>({comedyData.length})</span></div>
                        </Link>

                        <Link to='/art'>
                            <div className='rounded-full cursor-pointer border border-newcolor p-2 px-4 text-sm md:text-base whitespace-nowrap'>Art <span className='text-third font-korolev font-normal'>({artData.length})</span></div>
                        </Link>

                        <Link to='/drama'>
                            <div className='rounded-full cursor-pointer bg-red-600 text-white p-2 px-4 text-sm md:text-base whitespace-nowrap'>Drama <span className='font-korolev font-normal'>({dramaData.length})</span></div>
                        </Link>
                    </div>
                </div>

                <div className='relative w-full h-full flex flex-col justify-center items-center'>
                    <div className='w-full h-full flex flex-col justify-center items-center mb-14'>
                        {/* Desktop view: 3-column grid layout */}
                        <div className='hidden md:grid grid-cols-3 gap-4 w-full h-full relative'>
                            {currentProducts.map((card, index) => (
                                <Link to={`/eventDetails/${card.id}`} key={index}> {/* fallback to using index */}
                                    <div className='h-96 w-[392px] border mx-2 rounded-md cursor-pointer hover:shadow-lg'>
                                        <div className='relative'>
                                            <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                                            <span className='absolute top-2 right-2 px-3 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>Drama</span>
                                        </div>
                                        <div className='w-full p-2'>
                                            <h1 className='text-xl font-semibold py-2.5'>{card.name}</h1>
                                            <p className='flex items-center gap-1 pb-3'>
                                                <CiCalendar className='text-xl font-semibold' />
                                                <span className='text-sm font-bold text-newtextcolor'>{card.Date}</span>
                                            </p>
                                            <p className='flex items-center gap-1 pb-3'>
                                                <CiLocationOn className='text-xl font-semibold' />
                                                <span className='text-sm font-bold text-newtextcolor'>{card.Location}</span>
                                            </p>
                                            <div className='flex justify-between items-center w-full p-2 rounded-md bg-sky-100'>
                                                <div className='flex items-center'>
                                                    <LiaRupeeSignSolid className='text-xl font-semibold' />
                                                    {card.Price} ONWARDS
                                                </div>
                                                <div>| BUY NOW</div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Mobile view: horizontal scroll */}
                        <div className='md:hidden flex flex-col items-center w-full overflow-x-auto scrollbar-hide'>
                            {currentProducts.map((card, index) => (
                                <Link to={`drama/eventDetails/${card.id}`} key={index}> {/* fallback to using index */}
                                    <div className='w-[350px] h-auto border mx-2 rounded-md overflow-hidden mb-7'>
                                        <div className='relative'>
                                            <img src={card.image} alt="img" className='w-full h-52 rounded-t-md' />
                                            <span className='absolute top-2 right-3 object-cover px-2 py-0.5 bg-sky-500 text-white rounded-md font-semibold'>Drama</span>
                                        </div>
                                        <div className='w-full p-4'>
                                            <h1 className='text-lg font-semibold py-2'>{card.name}</h1>
                                            <p className='flex items-center gap-2 pb-2'>
                                                <CiCalendar className='text-lg' />
                                                <span className='text-xs font-bold text-newtextcolor'>{card.Date}</span>
                                            </p>
                                            <p className='flex items-center gap-2 pb-2'>
                                                <CiLocationOn className='text-lg' />
                                                <span className='text-xs font-bold text-newtextcolor'>{card.Location}</span>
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
                        <div className='flex justify-center mt-4'>
                            {/* Conditionally render Previous Button */}
                            {currentPage > 1 && (
                                <button
                                    className='mx-1 px-3 py-1 rounded text-2xl text-rose-600'
                                    onClick={handlePrevious}
                                >
                                    <BiSolidLeftArrow/>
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
                                <BiSolidRightArrow/>
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            </div>
        </>
    )
}

export default Drama
