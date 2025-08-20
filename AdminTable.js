import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { LiaRupeeSignSolid } from "react-icons/lia";
import { MdOutlineCancel } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom';
import { IoTicketOutline } from "react-icons/io5";
import { CiUser } from "react-icons/ci";
import { PiBookmarkSimpleLight } from "react-icons/pi";
import { CiCalendar } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import { IoWalletOutline } from "react-icons/io5";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { BiDetail } from "react-icons/bi";
import { BiMessageSquareDetail } from "react-icons/bi";
import { AiOutlineLogout } from "react-icons/ai";
import {  setUserEventData } from '../features/citySlice';
import { useDispatch, useSelector } from 'react-redux';
import Swal from "sweetalert2";

const AdminTable = () => {

  const [data, setData] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [updatedEvent, setUpdatedEvent] = useState({});
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [base64Image, setBase64Image] = useState('');
  const [genre, setGenre] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [about, setAbout] = useState('');
  const [title, setTitle] = useState('');
  const [city, setCities] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [UserData, setUserData] = useState(false);
  const [EventData,setEventData]=useState("");

      const dispatch = useDispatch();
      const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/viewall/data")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        setData(error);
      })
  }, [])

  const handleEditClick = (event) => {
    setEditingEvent(event);
    setUpdatedEvent(event);
    setImageFile(null);
    // setCity(event.city);
  };


  const handleSaveChanges = () => {

    axios.put(`http://localhost:8080/viewall/update/${editingEvent.id}`, updatedEvent)
      .then(response => {

        const updatedEventData = response.data;

        setData(prevData => prevData.map(item =>
  item.id === editingEvent.id
    ? { ...item, ...updatedEventData }  // merge the updated event data into the existing item
    : item
          ));


        setEditingEvent(null);
        window.location.reload();
        
      })
      .catch(error => {
        console.error("Error updating event:", error);
      });
  };


  useEffect(() => {
    const storedName = localStorage.getItem("EventuserName");
    const storedEmail = localStorage.getItem("EventuserEmail");

    if (storedName) {
      const nameParts = storedName.split(" ");
      const fName = nameParts[0];
      const lName = nameParts[1] || "";

      const fNameFirstLetter = fName.charAt(0).toUpperCase();
    const lNameFirstLetter = lName.charAt(0).toUpperCase();
    // console.log(fNameFirstLetter, lNameFirstLetter);  // To check the first letters

      setEventData({ fNameFirstLetter, lNameFirstLetter, emilsss: storedEmail });
    } else {
      setEventData({ fName: "Guest", lName: "", emilsss: "" });
    }
  }, []);

  const handleDelete = (id) => {
    setEventToDelete(id);
    setShowConfirmModal(true);
  };


  const confirmDelete = () => {
    axios.delete(`http://localhost:8080/viewall/delete/${eventToDelete}`)
      .then(response => {

        setData((prevData) => prevData.filter(item => item.id !== eventToDelete));
        setShowConfirmModal(false);
      })
      .catch(error => {
        console.error("Error deleting event:", error);
      });
  };


  const cancelDelete = () => {
    setShowConfirmModal(false);
    setEventToDelete(null);
  };


  const [addNewModal, setOpenAddNew] = useState(false);

  const handleAddNewProduct = () => {
    setOpenAddNew(true);

  }




  const handleSubmit = (e) => {
    e.preventDefault();


    // console.log(city)

    const data = {
      image: base64Image,
      genre,
      date,
      location,
      price,
      about,
      title,
      city,
    };

    axios.post('http://localhost:8080/viewall/event', data)
      .then(() => {
        setSuccess('Data posted successfully!');
        setError(null);
        setEditingEvent(null);
        resetForm();
        window.location.reload();
      })
      .catch(() => {
        setError('Failed to post data');
        setSuccess(null);
      });

    setOpenAddNew(false);

  };

  const resetForm = () => {
    setTitle('');
    setGenre('');
    setDate('');
    setLocation('');
    setCities('');
    setAbout('');
    setPrice('');
    setSuccess(null);
    setError(null);
    setBase64Image(null);  // Reset the image preview
  };

  const handleImageChange = (e) => {
    console.log(e);
    var reader = new FileReader();
    reader.readAsDataURL(e.target.files[0]);
    reader.onload = () => {
      setBase64Image(reader.result);
      // console.log(reader.result);
    };
    reader.onerror = error => {
      console.log("error" + error)
    }
  }

  const handleEditImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageFile(reader.result);
        setUpdatedEvent((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };


  const filteredData = data.filter(item => {
    const value = item.title || '';
    const value2 = item.genre || '';
    const value3 = item.location || '';
    return (
      value.toLowerCase().includes(searchQuery.toLowerCase()) ||
      value2.toLowerCase().includes(searchQuery.toLocaleLowerCase()) ||
      value3.toLowerCase().includes(searchQuery.toLocaleLowerCase())
    );
  });

  const handleInputChange = (setter) => (e) => {
    const value = e.target.value;
    // Capitalize first letter and make the rest lowercase
    const formattedValue = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
    setter(formattedValue);
  };


  const today = new Date().toISOString().split('T')[0];


  const [events, setEvents] = useState([]); // Array to store events
  const addEvent = (eventDate) => {
    if (new Date(eventDate) < new Date()) {
      alert('Event date has passed. Removing the event.');
      return; // Prevent adding past event
    }
    setEvents((prevEvents) => [...prevEvents, { date: eventDate }]);
  };

  useEffect(() => {
    setEvents((prevEvents) =>
      prevEvents.filter((event) => new Date(event.date) >= new Date())
    );
  }, [date]);


  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);

   if (new Date(selectedDate) < new Date()) {
      alert('This event date has passed and will be removed.');
      setEvents((prevEvents) => prevEvents.filter(event => new Date(event.date) !== new Date(selectedDate)));
    } else {
      addEvent(selectedDate);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault(); 
      handleSaveChanges(); 
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'long' }); 
    const year = date.getFullYear().toString().slice(-2); 

    return `${month} ${day}, ${year}`;
  };


    const handleLogout = () => {
    
  
        Swal.fire({
            title: "Sign Out Successful!",
            text: "You have successfully Signed out from your account.",
            icon: "success",
            backdrop: true,
          });
  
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
                title:"Logged Out!", 
                text:"You have been successfully logged out.",
                icon:"success",
                color: "#ffffff", 
                background: "rgb(12, 23, 47)", 
                confirmButtonColor: "#0ea5e9",
                timer: 3000,  // Duration in milliseconds (3000 ms = 3 seconds)
                timerProgressBar: true,  
              });
              localStorage.removeItem("EventuserName");
              localStorage.removeItem("EventuserEmail");
              setEventData(EventData == '');
              navigate('/');
            }
          });
          
  
    };

  return (
    <>

      <div className='md:py-3 md:pl-4 bg-white z-50 text-primary border-b border fixed flex justify-between items-center md:space-x-8 w-full py-1 px-2.5'>
        <Link to="/"> <h1 className='text-3xl font-extrabold font-roboto flex'>Apnashow.in <IoTicketOutline className="ml-2 mt-1 text-sky-500" /></h1></Link>

        {/* <div className='flex items-center '>
              Venky Etkal */}
        {/* <div className='w-10 h-10 rounded-full border border-gray-700 cursor-pointer hover:border-white hover:bg-primary hover:text-white flex justify-center items-center'
          onClick={() => setUserData(!UserData)}>
          <CiUser className='text-xl' />
        </div> */}
        <div className='w-10 h-10 rounded-full border border-gray-700 cursor-pointer hover:border-white flex justify-center items-center bg-primary text-white'>
                    {EventData == '' ?
                      <CiUser className='text-xl'/>
                      :
                      <Link>
                        <p onClick={() => setUserData(!UserData)}>A</p>
                        {/* <p onClick={() => setUserData(!UserData)}>{EventData.fNameFirstLetter} {EventData.lNameFirstLetter}</p> */}
                      </Link>
                    }
        
        </div>
        {UserData && (
          <div className='h-max shadow-2xl bg-white absolute right-0 top-14 z-50 mt-2 py-2 pb-10 rounded-b-md px-4'>

            <p className='border-b cursor-pointer border-gray-500 py-2 font-korolev hover:text-sky-500 min-h-[40px] gap-2 flex justify-between' >
              <span>Signed in with:- </span>
              <span>admin@gmail.com</span>
              {/* <span>{EventData.emilsss}</span> */}
            </p>
            <p className='border-b cursor-pointer border-gray-500 py-2 font-korolev hover:text-red-500 min-h-[40px] gap-4 flex justify-between items-center' onClick={handleLogout}>
              <span>Log Out</span>
              <span><AiOutlineLogout className='text-xl' /></span>
            </p>
          </div>
        )}
        {/* </div> */}



      </div>
      <div className="w-full h-full py-10 overflow-x-auto">

        <div className="w-full md:h-16 h-14 flex justify-center items-center bg-white pb-20">
          <p>lorem1000s</p>
        </div>

        <div className="flex justify-center items-center md:gap-10 gap-4 pb-16">
          <input
            type="text"
            placeholder="Search by Event Name ,genre ,location...."
            className="border p-2.5 rounded-lg md:w-[850px] w-52 border-zinc-400 placeholder:text-zinc-500"
            value={searchQuery}
            onChange={handleSearch}
          />
          <button
            className="md:p-2.5 p-2.5 md:px-4 bg-sky-500 text-white font-korolev rounded-lg"
            onClick={handleAddNewProduct}
          >
            Add New Event
          </button>
        </div>

        <div className='w-full h-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-28 gap-8'>
          {filteredData.length > 0 ? (
            filteredData.map((card, index) => (
              <div
                className='w-full bg-white rounded-lg shadow-lg h-full border border-gray-300 hover:shadow-2xl transition-shadow duration-300'
                key={index}
              >

                <img
                  src={card.image}
                  alt="img error"
                  className="w-full h-48 object-cover rounded-t-lg"
                />


                <div className='p-4'>
                  <p className='text-xl font-semibold text-gray-800 mb-2'>

                    {card.title}</p>
                  <p className='text-sm text-gray-600 flex items-center gap-1 mb-1'>
                    <PiBookmarkSimpleLight className="text-lg md:text-xl" />
                    <span className="text-sm font-korolev">{card.genre}</span>

                  </p>
                  <p className='text-sm text-gray-600 flex items-center gap-1 mb-1'>
                    <CiCalendar className="text-lg md:text-xl" />
                    <span className="text-sm font-korolev">{formatDate(card.date)}</span>
                  </p>
                  <p className='text-sm text-gray-600 flex items-center gap-1 mb-1'>

                    <IoLocationOutline className="text-lg md:text-xl" />
                    <span className="text-sm font-korolev">{card.location} | {card.city}</span>
                  </p>

                  {/* <p className='text-sm text-gray-600 flex items-center gap-1 mb-1'>
                    
                    <BiMessageSquareDetail className="text-lg md:text-xl" />
                    <span className="text-sm font-korolev">{card.about}</span>
                       
                       </p> */}

                  {/* Buttons */}
                  <div className='w-full flex justify-between space-x-4'>

                    <div className="flex items-center gap-1.5">
                      <IoWalletOutline className="text-lg md:text-xl mt-1" />
                      <span className="flex items-center text-lg md:text-xl font-bold">
                        <FaIndianRupeeSign className="text-lg md:text-xl mt-1" />
                        {card.price}
                      </span>
                    </div>

                    <div>
                      <button
                        className=" py-2 px-4 border rounded-md bg-sky-500 text-white font-medium hover:bg-sky-600 transition-colors"
                        onClick={() => handleEditClick(card)}
                      >
                        Edit
                      </button>
                      <button
                        className=" py-2 px-4 border rounded-md bg-red-500 text-white font-medium hover:bg-red-600 transition-colors"
                        onClick={() => handleDelete(card.id)}
                      >
                        Delete
                      </button>

                    </div>



                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className='col-span-3 text-center text-gray-500 text-lg'>
              No data available
            </div>
          )}
        </div>


      </div>

      {addNewModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50" onClick={() => setOpenAddNew(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg md:w-1/2 lg:w-2/4 md:mt-7 mt-5" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSubmit}>

              <h2 className="text-2xl font-bold mb-4 text-center">Add New Event</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="title"
                  value={title}
                  onChange={handleInputChange(setTitle)}
                  placeholder="Event Name"
                  className="w-full border px-4 py-2 rounded-lg"
                />
                <input
                  type="text"
                  name="genre"
                  value={genre}
                  onChange={handleInputChange(setGenre)}
                  placeholder="Genre"
                  className="w-full border px-4 py-2 rounded-lg"
                />
                <input
                  type="date"
                  name="date"
                  value={date}
                  onChange={handleDateChange}
                  min={today}
                  className="w-full border px-4 py-2 rounded-lg"
                />
                <input
                  type="text"
                  name="location"
                  value={location}
                  onChange={handleInputChange(setLocation)}
                  placeholder="Location"
                  className="w-full border px-4 py-2 rounded-lg"
                />
                <input
                  type="text"
                  name="city"
                  value={city}
                  onChange={handleInputChange(setCities)}
                  placeholder="City"
                  className="w-full border px-4 py-2 rounded-lg"
                />
                <textarea
                  name="about"
                  value={about}
                  onChange={handleInputChange(setAbout)}
                  placeholder="About"
                  className="w-full border px-4 py-2 rounded-lg"
                />
                <input
                  type="number"
                  name="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Price"
                  className="w-full border px-4 py-2 rounded-lg"
                />

                <input
                  type="file"
                  name="image"
                  onChange={handleImageChange}
                  className="w-full border px-4 py-2 rounded-lg"
                />

                {base64Image && (
                  <div className="mb-4">
                    <img
                      src={base64Image}
                      alt="Selected Preview"
                      className="md:w-32 md:h-32 w-10 h-10 object-cover rounded-lg"
                    />
                  </div>
                )}

              </div>

              <div className="flex justify-end mt-4 space-x-3">
                {success && <div className="text-green-500 mt-2">{success}</div>}
                {error && <div className="text-red-500 mt-2">{error}</div>}
                <button
                  onClick={() => setOpenAddNew(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Add Event
                </button>


              </div>
            </form>
          </div>
        </div>
      )}


      {editingEvent && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50" onClick={() => setEditingEvent(false)}>
          <div className="bg-white p-6 rounded-lg shadow-lg md:w-1/2 lg:w-2/4 md:mt-7 mt-5" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={(e) => {
              e.preventDefault();
              handleSaveChanges();
            }}>
              <h2 className="text-2xl font-bold mb-4 text-center">Edit Event</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="title"
                  value={updatedEvent.title}
                  onChange={(e) => setUpdatedEvent({ ...updatedEvent, title: e.target.value })}
                  placeholder="Event Name"
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />
                <input
                  type="text"
                  name="genre"
                  value={updatedEvent.genre}
                  onChange={(e) => setUpdatedEvent({ ...updatedEvent, genre: e.target.value })}
                  placeholder="Genre"
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />
                <input
                  type="date"
                  name="date"
                  value={updatedEvent.date}
                  min={today}
                  onChange={(e) => setUpdatedEvent({ ...updatedEvent, date: e.target.value })}
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />
                <input
                  type="text"
                  name="location"
                  value={updatedEvent.location}
                  onChange={(e) => setUpdatedEvent({ ...updatedEvent, location: e.target.value })}
                  placeholder="Location"
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />
                <input
                  type="text"
                  name="city"
                  value={updatedEvent.city}
                  onChange={(e) => setUpdatedEvent({ ...updatedEvent, city: e.target.value })}
                  placeholder="City"
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />

                <input
                  type="number"
                  name="price"
                  value={updatedEvent.price}
                  onChange={(e) => setUpdatedEvent({ ...updatedEvent, price: e.target.value })}
                  placeholder="Price"
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />
                <textarea
                  name="about"
                  value={updatedEvent.about}
                  onChange={(e) => setUpdatedEvent({ ...updatedEvent, about: e.target.value })}
                  placeholder="About"
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />
                {updatedEvent.image && (
                  <div>
                    <img
                      src={updatedEvent.image}
                      alt="Previous or selected"
                      className="md:w-20 md:h-20 h-10 w-10 object-cover rounded-lg"
                      onKeyDown={(e) => handleKeyPress(e)}
                    />
                  </div>
                )}
                <input
                  type="file"
                  name="image"
                  onChange={handleEditImageChange}
                  className="w-full border px-4 py-2 rounded-lg"
                  onKeyDown={(e) => handleKeyPress(e)}
                />

              </div>
              <div className="flex justify-end mt-4 space-x-3">
                <button
                  onClick={() => setEditingEvent(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg"

                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"

                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}



      {showConfirmModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-3/4 md:w-1/2 lg:w-1/3">
            <h2 className="text-xl font-bold mb-4 text-center">Are you sure you want to delete this event?</h2>
            <div className="flex justify-center gap-4">
              <button
                className="p-2 bg-red-500 text-white rounded-lg"
                onClick={confirmDelete}
              >
                Yes, Delete
              </button>
              <button
                className="p-2 bg-gray-500 text-white rounded-lg"
                onClick={cancelDelete}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default AdminTable;