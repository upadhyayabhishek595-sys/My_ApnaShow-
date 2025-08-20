import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PiBookmarkSimpleLight } from "react-icons/pi";
import { CiCalendar } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { IoWalletOutline } from "react-icons/io5";
import { FaIndianRupeeSign } from "react-icons/fa6";
import mic from "../images/mic.png"
import lang from "../images/lang.png"
import age from "../images/age.png"
import Swal from "sweetalert2";
// import Razorpay from "razorpay";

const EventDetail = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isPurchased, setIsPurchased] = useState(false);
    const [amount, setAmount] = useState(0);



    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = () => {
            resolve(true);
          };
          script.onerror = () => {
            resolve(false);
          };
          document.body.appendChild(script);
        });
      };

    const handlePayment = async () => {
    try {
      // Load Razorpay script dynamically
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        throw new Error("Failed to load Razorpay script");
      }

   
      const response = await axios.post("http://localhost:8080/api/payment/create-order", {
        amount: amount,
      });
      const order = response.data;

      const options = {
        key: "rzp_test_O6sffKpK7B5fJv", // Replace with your Razorpay Key ID
        amount: order.amount,
        currency: order.currency,
        name: "Venky Etkal",
        description: "Test Transaction",
        order_id: order.id,
        handler: async (response) => {
          const verifyResponse = await axios.post("http://localhost:8080/api/payment/verify-payment", {
            order_id: response.razorpay_order_id,
            payment_id: response.razorpay_payment_id,
            signature: response.razorpay_signature,
          });
          if (verifyResponse.data) {
            // alert("Payment Successful!");
            setIsPurchased(true);
            handleBuyNow();

          } else {
            // alert("Payment Failed!");
          }
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "8850157851",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options); // Use window.Razorpay
      rzp.open();
    } catch (error) {
      console.error("Payment Error:", error);
    //   alert("Payment failed. Please try again.");
    }
  };

    useEffect(() => {
        // Fetch data from the API

        axios
            .get(`http://localhost:8080/viewall/data/${id}`)
            .then((response) => {
                setData(response.data);
                setLoading(false); // Set loading to false once data is fetched
                // console.log(response.data.price)
                setAmount(response.data.price)
                const recentlyViewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];

                const filteredRecentlyViewed = recentlyViewed.filter(item => item.id !== response.data.id);

                filteredRecentlyViewed.unshift({
                    id: response.data.id,
                    title: response.data.title,
                    image: response.data.image,
                });

                const updatedRecentlyViewed = filteredRecentlyViewed.slice(0, 6);
                // console.log(updatedRecentlyViewed)
                localStorage.setItem('recentlyViewed', JSON.stringify(updatedRecentlyViewed));

                const storedEvents = JSON.parse(localStorage.getItem('selectedEvents')) || [];
                const alreadyPurchased = storedEvents.some(event => event.id === response.data.id);
                setIsPurchased(alreadyPurchased);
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

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'long' }); // "November"
        const year = date.getFullYear().toString().slice(-2); // Get the full year

        return `${month} ${day},  ${year}`;
    };


    const handleBuyNow = () => {
        // Check if the event is already purchased
        const storedEvents = JSON.parse(localStorage.getItem('selectedEvents')) || [];
        const isAlreadyPurchased = storedEvents.some(event => event.id === data.id);

        if (isAlreadyPurchased) {
            // If already purchased, show the "Already Purchased" message
            Swal.fire({
                title: "Already Purchased!",
                text: "You have already booked this event.",
                icon: "info",  // Use "info" icon for already purchased state
                confirmButtonText: "OK",
                background: "rgb(12, 23, 47)",
                color: "#ffffff",
                confirmButtonColor: "#0ea5e9",  // Optional: color for already purchased state
                backdrop: true,
            });
        } else {
            // If not, store the event data and show the "Purchase Successful" message
            const eventDetails = {
                id: data.id,
                title: data.title,
                image: data.image,
                price: data.price,
                genre: data.genre,
                location: data.location,
                city: data.city,
                date: data.date,
            };

            storedEvents.push(eventDetails);
            localStorage.setItem('selectedEvents', JSON.stringify(storedEvents));

            // Mark the event as purchased
            setIsPurchased(true);

            // Show the "Purchase Successful" message
            Swal.fire({
                title: "Purchase Successful!",
                text: "Your booking has been confirmed 🎉",
                icon: "success",
                confirmButtonText: "OK",
                backdrop: true,
                background: "rgb(12, 23, 47)",
                color: "#ffffff",
                confirmButtonColor: "#0ea5e9",

            });
        }
    };


    return (
        <>

            <div className='w-full md:h-16 h-14 flex justify-center items-center bg-red-600'>
                <p>lorem1000s</p>
            </div>

            <div className="w-full  md:px-16 lg:px-36  lg:py-12 flex flex-col lg:flex-row gap-8">

                {/* Left Section - Image and About */}
                <div className="rounded-md w-full lg:w-[65%]">
                    {data ? (
                        <img src={data.image} alt="img" className="w-full h-[250px] md:h-[350px] lg:h-[450px]  md:rounded-xl" />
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
                                <h1 className="text-lg md:text-xl font-bold mb-3">{data.title}</h1>
                                <p className="flex items-center gap-1 mb-3">
                                    <PiBookmarkSimpleLight className="text-lg md:text-xl" />
                                    <span className="text-sm font-korolev">{data.genre}</span>
                                </p>
                                <p className="flex items-center gap-1 mb-3">
                                    <CiCalendar className="text-lg md:text-xl" />
                                    <span className="text-sm font-korolev">{formatDate(data.date)}</span>
                                </p>
                                <p className="flex items-center gap-1 mb-6">
                                    <IoLocationOutline className="text-lg md:text-xl" />
                                    <span className="text-sm font-korolev">{data.location} | {data.city}</span>
                                </p>

                                <div className="flex justify-between items-center gap-2">
                                    <div className="flex items-center gap-1.5">
                                        <IoWalletOutline className="text-lg md:text-xl mt-1" />
                                        <span className="flex items-center text-lg md:text-xl font-bold">
                                            <FaIndianRupeeSign className="text-lg md:text-xl mt-1" />
                                            {data.price} onwards
                                        </span>
                                    </div>
                                    {/* <button onClick={handleBuyNow} className={`font-bold text-base md:text-lg py-1.5 px-4 md:px-5 rounded-md font-korolev ${isPurchased ? 'bg-gray-400' : 'bg-rose-600 text-white'}`} >
                                        {isPurchased ? 'Purchased' : 'BUY NOW'}
                                    </button> */}
                                    <button  onClick={!isPurchased ? handlePayment : handleBuyNow} className={`font-bold text-base md:text-lg py-1.5 px-4 md:px-5 rounded-md font-korolev ${isPurchased ? 'bg-gray-400' : 'bg-rose-600 text-white'}`} >
                                        {isPurchased ? 'Purchased' : 'BUY NOW'} 
                                        {/* BUY NOW */}
                                    </button>
                                </div>
                            </div>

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
                            {data.about}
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
                        <h1 className="text-lg md:text-xl font-bold mb-3">{data.title}</h1>
                        <p className="flex items-center gap-1 mb-3">
                            <PiBookmarkSimpleLight className="text-lg md:text-xl" />
                            <span className="text-sm font-korolev">{data.genre}</span>
                        </p>
                        <p className="flex items-center gap-1 mb-3">
                            <CiCalendar className="text-lg md:text-xl" />
                            <span className="text-sm font-korolev">{formatDate(data.date)}</span>
                        </p>
                        <p className="flex items-center gap-1 mb-6">
                            <IoLocationOutline className="text-lg md:text-xl" />
                            <span className="text-sm font-korolev">{data.location} | {data.city}</span>
                        </p>

                        <div className="flex justify-between items-center gap-2">
                            <div className="flex items-center gap-1.5">
                                <IoWalletOutline className="text-lg md:text-xl mt-1" />
                                <span className="flex items-center text-lg md:text-xl font-bold">
                                    <FaIndianRupeeSign className="text-lg md:text-xl mt-1" />
                                    {data.price} onwards
                                </span>
                            </div>
                            {/* <button onClick={handleBuyNow} className={`font-bold text-base md:text-lg py-1.5 px-4 md:px-5 rounded-md font-korolev ${isPurchased ? 'bg-gray-400' : 'bg-rose-600 text-white'}`} >
                                {isPurchased ? 'Purchased' : 'BUY NOW'}
                            </button> */}

                            <button  onClick={!isPurchased ? handlePayment : handleBuyNow} className={`font-bold text-base md:text-lg py-1.5 px-4 md:px-5 rounded-md font-korolev ${isPurchased ? 'bg-gray-400' : 'bg-rose-600 text-white'}`} >
                                {isPurchased ? 'Purchased' : 'BUY NOW'} 
                             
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
    );
};

export default EventDetail;
