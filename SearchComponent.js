import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { GoSearch } from "react-icons/go";
import { HiOutlineTicket } from "react-icons/hi2";
import { Link } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';

const SearchComponent = () => {
    const [data, setData] = useState([]);
    const [activeTab, setActivetab] = useState("all");
    const [music, setMusicData] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [com, setComedyData] = useState([]);
    const handleTabClick = (e) => {
        setActivetab(e);
    };

    const allData = [
        'http://localhost:8080/viewall/data',

    ];

    useEffect(() => {
        axios.all(allData.map(prod => axios.get(prod)))
            .then(response => {
                const combinedProducts = response.flatMap(res => res.data);
                setData(combinedProducts);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });

        axios.get('http://localhost:8080/viewall/data/music')
            .then(response => {
                setMusicData(response.data);
            })
            .catch(error => {
                console.error("Error fetching music data:", error);
            });

        axios.get('http://localhost:8080/viewall/data/comedy')
            .then(response => {
                setComedyData(response.data);
            })
            .catch(error => {
                console.error("Error fetching music data:", error);
            });
    }, []);

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
    };

    // const filteredProducts = data.filter(item =>
    //     item.name.toLowerCase().includes(searchQuery.toLowerCase())
    // );

    const filteredProducts = data.filter(item => {
        const value = item.title || '';
        const value2 = item.genre || '';
        const value3 = item.location || '';
        const value4 = item.city || '';

        return (
          value.toLowerCase().includes(searchQuery.toLowerCase()) ||
          value2.toLowerCase().includes(searchQuery.toLocaleLowerCase()) ||
          value3.toLowerCase().includes(searchQuery.toLocaleLowerCase()) ||
          value4.toLowerCase().includes(searchQuery.toLocaleLowerCase())

        );
      });

    const musicProduct = music.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase())

    )

    const comedyProduct = com.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase())
    )


    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate();
        const month = date.toLocaleString('default', { month: 'short' }); // "November"
        const year = date.getFullYear(); // Get the full year
      
        return `${month}  ${day}, ${year}`;
      };
    return (
        <>
            <ScrollToTop />
            <div className='w-full md:h-16 h-14 bg-secondary'>
                {/* Top Section */}
            </div>

            <div className='w-full h-full py-10 px-5 md:px-16 lg:px-36 bg-offwhite'>
                {/* Search Bar */}
                <div className='w-full flex items-center border rounded-lg gap-3 px-3 md:pl-5'>
                    <GoSearch className='text-xl md:text-2xl text-gray-500' />
                    <input
                        type="text"
                        className='w-full py-2.5 md:py-3.5 outline-none placeholder:text-base md:placeholder:text-lg'
                        placeholder='Find your next concert, comedy show, cricket match, football game...'
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                </div>

                {/* Trending Events Heading */}
                <p className='py-3 flex items-center gap-2 text-base md:text-lg'>
                    <HiOutlineTicket className='text-sky-500' />
                    Trending events
                </p>

                {/* Buttons for Event Categories */}
                <div className='w-full flex justify-start gap-2 md:gap-4 overflow-x-auto scroll-smooth scrollbar-hide whitespace-nowrap'>
                    <button className={`p-1 px-3 md:px-4 border rounded-lg font-korolev text-sm md:text-base ${activeTab === "all" ? "bg-black text-white border-none" : "border"}`} onClick={() => handleTabClick("all")}>All</button>
                    <button className={`p-1 px-3 md:px-4 border rounded-lg font-korolev text-sm md:text-base ${activeTab === "music" ? "bg-black text-white border-none" : "border"}`} onClick={() => handleTabClick("music")}>Music</button>
                    <button className={`p-1 px-3 md:px-4 border rounded-lg font-korolev text-sm md:text-base ${activeTab === "comedy" ? "bg-black text-white border-none" : "border"}`} onClick={() => handleTabClick("comedy")}>Comedy</button>
                    {/* <button className={`p-1 px-3 md:px-4 border rounded-lg font-korolev text-sm md:text-base ${activeTab === "weekend" ? "bg-black text-white border-none" : "border"}`} onClick={() => handleTabClick("weekend")}>This Weekend</button>
                    <button className={`p-1 px-3 md:px-4 border rounded-lg font-korolev text-sm md:text-base ${activeTab === "below" ? "bg-black text-white border-none" : "border"}`} onClick={() => handleTabClick("below")}>Below 499</button> */}
                </div>

                {/* Event List */}
                {activeTab === "all" && (
                    <ul className='flex flex-col gap-4 py-7'>
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map(item => (
                                <Link to={`/eventDetails/${item.id}`} key={item.id}>
                                    <li className='border p-2 md:p-3 cursor-pointer bg-white text-black rounded-lg w-full flex items-center'>
                                        <p className='text-sm md:text-base font-semibold font-korolev w-2/4'>{item.title}, {item.city}</p>
                                        <p className='text-xs md:text-sm w-2/4 text-gray-600 font-medium leading-relaxed'>{formatDate(item.date)}</p>
                                        <p className='p-1 md:p-2 bg-sky-100 rounded-full text-xs gap-1 flex items-center'>
                                            <HiOutlineTicket />
                                            {item.genre}
                                        </p>
                                    </li>
                                </Link>

                            ))
                        ) : (
                            <div className='w-full h-40 flex justify-center font-korolev text-sky-500 items-center md:text-3xl text-lg'>
                                "No matching events found. Try searching for something else."
                            </div>

                        )
                        }
                    </ul>
                )
                }

                {activeTab === "music" && (
                    <ul className='flex flex-col gap-4 py-7'>
                        {musicProduct.length > 0 ? (
                            musicProduct.map(data => (
                                <Link to={`/musicDetails/${data.id}`} key={data.id}>
                                    <li className='border p-2 md:p-3 cursor-pointer bg-white text-black rounded-lg w-full flex items-center'>
                                        <p className='text-sm md:text-base font-semibold font-korolev w-2/4'>{data.title}, {data.city}</p>
                                        <p className='text-xs md:text-sm w-2/4 text-gray-600 font-medium leading-relaxed'>{formatDate(data.date)}</p>
                                        <p className='p-1 md:p-2 bg-sky-100  rounded-full text-xs gap-1 flex items-center'>
                                            <HiOutlineTicket />
                                            {data.genre}
                                        </p>
                                    </li>
                                </Link>
                            ))) : (
                            <div className='w-full h-40 flex justify-center text-sky-500  items-center md:text-3xl text-lg'>
                                "No matching events found. Try searching for something else."
                            </div>
                        )}
                    </ul>
                )}

                {activeTab === "comedy" && (
                    <ul className='flex flex-col gap-4 py-7'>
                        {comedyProduct.length > 0 ? (
                            comedyProduct.map(data => (
                                <Link to={`/musicDetails/${data.id}`} key={data.id}>
                                    <li className='border p-2 md:p-3 cursor-pointer bg-white text-black rounded-lg w-full flex items-center'>
                                        <p className='text-sm md:text-base font-semibold font-korolev w-2/4'>{data.title},  {data.city}</p>
                                        <p className='text-xs md:text-sm w-2/4 text-gray-600 font-medium leading-relaxed'>{formatDate(data.date)}</p>
                                        <p className='p-1 md:p-2 bg-sky-100 rounded-full text-xs gap-1 flex items-center'>
                                            <HiOutlineTicket />
                                            {data.genre}
                                        </p>
                                    </li>
                                </Link>
                            ))) : (
                            <div className='w-full h-40 flex justify-center text-sky-500  items-center md:text-3xl text-lg'>
                                "No matching events found. Try searching for something else."
                            </div>
                        )}
                    </ul>
                )}

            </div>
        </>
    );
};

export default SearchComponent;
