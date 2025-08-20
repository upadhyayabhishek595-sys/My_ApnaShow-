import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PiBookmarkSimpleLight } from "react-icons/pi";
import { CiCalendar } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { IoWalletOutline } from "react-icons/io5";
import { FaIndianRupeeSign } from "react-icons/fa6";
import mic from "./images/mic.png"
import lang from "./images/lang.png"
import age from "./images/age.png"

const Sliderdetails = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch data from the API

        axios
            .get(`https://667b881abd627f0dcc92e8e4.mockapi.io/EcommerceAPI/${id}`)
            .then((response) => {
                setData(response.data);
                setLoading(false); // Set loading to false once data is fetched
            })
            .catch((error) => {
                setError(error);
                setLoading(false); // Set loading to false on error
            });
    }, [id]);

        // Display loading state
        if (loading) {
            return <div>Loading...</div>;
        }
    
        // Display error message if there's an error
        if (error) {
            return <div>Error fetching data: {error.message}</div>;
        }
  return (
    <div>
       <>
            <div className='w-full md:h-16 h-14 flex justify-center items-center bg-red-600'>
                <p>lorem1000s</p>
            </div>

            <div className="w-full  md:px-16 lg:px-36  lg:py-12 flex flex-col lg:flex-row gap-8">

                {/* Left Section - Image and About */}
                <div className="rounded-md w-full lg:w-[65%]">
                    {data ? (
                        <img src={data.image} alt="img" className="w-full h-[250px] md:h-[350px] lg:h-[450px] rounded-md" />
                    ) : (
                        <p>No data found.</p>
                    )}
                    <div className="w-full px-4 py-6 md:py-8 lg:py-10">
                       <div className="w-full border-b md:pt-0">
                            <p className="text-xl md:text-2xl font-korolev font-bold border-b-2 border-black w-max h-min">About</p>
                        </div>
                        <div className="flex md:hidden flex-col w-full lg:w-[35%]">

                            {/* Event Details */}
                            <div className=" pt-7 mb-2">
                                <h1 className="text-lg md:text-xl font-bold mb-3">{data.name}</h1>
                                <p className="flex items-center gap-1 mb-3">
                                    <PiBookmarkSimpleLight className="text-lg md:text-xl" />
                                    <span className="text-sm font-korolev">{data.gener}</span>
                                </p>
                                <p className="flex items-center gap-1 mb-3">
                                    <CiCalendar className="text-lg md:text-xl" />
                                    <span className="text-sm font-korolev">{data.Date}</span>
                                </p>
                                <p className="flex items-center gap-1 mb-6">
                                    <IoLocationOutline className="text-lg md:text-xl" />
                                    <span className="text-sm font-korolev">{data.Location}</span>
                                </p>

                                <div className="flex justify-between items-center gap-2">
                                    <div className="flex items-center gap-1.5">
                                        <IoWalletOutline className="text-lg md:text-xl mt-1" />
                                        <span className="flex items-center text-lg md:text-xl font-bold">
                                            <FaIndianRupeeSign className="text-lg md:text-xl mt-1" />
                                            {data.Price} onwards
                                        </span>
                                    </div>
                                    <button className="bg-rose-600 text-white font-bold text-base md:text-lg py-1.5 px-4 md:px-5 rounded-md font-korolev">
                                        BUY NOW
                                    </button>
                                </div>
                            </div>

                            {/* Event Guide */}
                            <div className=" pt-5 md:px-6">
                                <div className="text-lg font-bold font-korolev py-2">
                                    Event Guide
                                </div>
                                <div className="py-4">
                                    <div className="flex items-center gap-2 mb-5">
                                        <img src={age} alt="img error" className="w-6 h-6 md:w-7 md:h-7" />
                                        <div>
                                            <div className="text-sm md:text-base font-korolev text-gray-500">For Age(s)</div>
                                            <div className="text-sm md:text-base font-korolev">16+</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 mb-5">
                                        <img src={lang} alt="img error" className="w-6 h-6 md:w-7 md:h-7" />
                                        <div>
                                            <div className="text-sm md:text-base font-korolev text-gray-500">Language</div>
                                            <div className="text-sm md:text-base font-korolev">English, Hindi</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 mb-5">
                                        <img src={mic} alt="img error" className="w-6 h-6 md:w-7 md:h-7" />
                                        <div>
                                            <div className="text-sm md:text-base font-korolev text-gray-500">Live Performance</div>
                                            <div className="text-sm md:text-base font-korolev">Enjoy a unique experience</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className='text-xl font-korolev font-bold md:hidden'>About the Event</p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-full lg:max-w-3xl mx-auto pt-3 md:pt-5">
                            Welcome to <span className="text-sky-500 font-semibold">LaughTrack</span>, your one-stop destination for discovering and booking the funniest comedy shows around! Whether you're looking to spend an evening filled with laughter or planning a fun night out with friends, we've got the best stand-up acts, improv performances, and comedy events waiting for you. Our mission is simple: to bring the joy of comedy to every corner of the city, making it easier than ever to find and book hilarious shows.
                        </p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-full lg:max-w-3xl mx-auto mt-4">
                            With <span className="text-sky-500 font-semibold">LaughTrack</span>, you'll never miss a punchline! We feature the top comedians from all over the country, along with fresh, rising talent from the local scene. Explore upcoming events, read reviews, and secure your tickets effortlessly—all in one place. Get ready to laugh out loud and make unforgettable memories with your favorite comedians!
                        </p>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-full lg:max-w-3xl mx-auto mt-4">
                            Because we believe that laughter is the best medicine, our platform is dedicated to spreading joy, one show at a time. So, what are you waiting for? Find a comedy show near you, book your seat, and prepare for a night of non-stop laughter.
                        </p>
                        <div className="mt-6 md:mt-8">
                            <button className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 md:py-3 px-4 md:px-6 rounded-md transition duration-300">
                                Browse Upcoming Shows
                            </button>
                        </div>
                    </div>
                </div>

                {/* Right Section - Event Details and Guide */}
                <div className="flex  flex-col w-full lg:w-[35%]">

                    {/* Event Details */}
                    <div className="md:block hidden rounded-md border-2 py-4 px-3.5 mb-5">
                        <h1 className="text-lg md:text-xl font-bold mb-3">{data.name}</h1>
                        <p className="flex items-center gap-1 mb-3">
                            <PiBookmarkSimpleLight className="text-lg md:text-xl" />
                            <span className="text-sm font-korolev">{data.gener}</span>
                        </p>
                        <p className="flex items-center gap-1 mb-3">
                            <CiCalendar className="text-lg md:text-xl" />
                            <span className="text-sm font-korolev">{data.Date}</span>
                        </p>
                        <p className="flex items-center gap-1 mb-6">
                            <IoLocationOutline className="text-lg md:text-xl" />
                            <span className="text-sm font-korolev">{data.Location}</span>
                        </p>

                        <div className="flex justify-between items-center gap-2">
                            <div className="flex items-center gap-1.5">
                                <IoWalletOutline className="text-lg md:text-xl mt-1" />
                                <span className="flex items-center text-lg md:text-xl font-bold">
                                    <FaIndianRupeeSign className="text-lg md:text-xl mt-1" />
                                    {data.Price} onwards
                                </span>
                            </div>
                            <button className="bg-rose-600 text-white font-bold text-base md:text-lg py-1.5 px-4 md:px-5 rounded-md font-korolev">
                                BUY NOW
                            </button>
                        </div>
                    </div>

                    {/* Event Guide */}
                    <div className="rounded-md md:block hidden border-2 py-4 px-4 md:px-6">
                        <div className="text-lg font-bold font-korolev border-b-2 py-2">
                            Event Guide
                        </div>
                        <div className="py-4">
                            <div className="flex items-center gap-2 mb-5">
                                <img src={age} alt="img error" className="w-6 h-6 md:w-7 md:h-7" />
                                <div>
                                    <div className="text-sm md:text-base font-korolev text-gray-500">For Age(s)</div>
                                    <div className="text-sm md:text-base font-korolev">16+</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 mb-5">
                                <img src={lang} alt="img error" className="w-6 h-6 md:w-7 md:h-7" />
                                <div>
                                    <div className="text-sm md:text-base font-korolev text-gray-500">Language</div>
                                    <div className="text-sm md:text-base font-korolev">English, Hindi</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 mb-5">
                                <img src={mic} alt="img error" className="w-6 h-6 md:w-7 md:h-7" />
                                <div>
                                    <div className="text-sm md:text-base font-korolev text-gray-500">Live Performance</div>
                                    <div className="text-sm md:text-base font-korolev">Enjoy a unique experience</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    </div>
  )
}

export default Sliderdetails
