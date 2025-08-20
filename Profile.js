import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation, Link } from 'react-router-dom'; // Add useLocation
import { updateUser, setInitials } from './features/citySlice'; // Assuming there's an updateUser action for updating profile
import { FaMapMarkerAlt } from "react-icons/fa";
import { MdEventBusy } from 'react-icons/md';
import Swal from "sweetalert2";
import { FaIndianRupeeSign } from "react-icons/fa6";

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'editProfile');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [userDatass, setUserDatass] = useState("");


  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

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
      }
    });


  };

  const handleEditProfile = () => {
    const updatedName = `${firstName} ${lastName}`;
    const updatedEmail = email;

    // Update localStorage
    localStorage.setItem("userName", updatedName);
    localStorage.setItem("userEmail", updatedEmail);

    // Update local state
    setUserDatass({
      fName: firstName,
      lName: lastName,
      emilsss: updatedEmail,
    });

    // Optionally update Redux (e.g., initials)
    const initials = updatedName
      .split(" ")
      .map((word) => word.charAt(0))
      .slice(0, 2)
      .join("");

    dispatch(setInitials(initials));

    alert("Profile updated successfully!");
  };


  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const storedEmail = localStorage.getItem("userEmail");

    if (storedName) {
      const nameParts = storedName.split(" ");
      const fName = nameParts[0];
      // console.log(fName)
      const lName = nameParts[1].charAt(0).toUpperCase() +nameParts[1].slice(1) || "";

      setUserDatass({ fName, lName, emilsss: storedEmail });
      setFirstName(fName);
      setLastName(lName);
      setEmail(storedEmail || "");
    } else {
      setUserDatass({ fName: "Guest", lName: "", emilsss: "" });
    }
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'long' }); // "November"
    const year = date.getFullYear().toString().slice(-2); // Get the full year

    return `${month} ${day}, ${year}`;
  };

  return (
    <>
      <div className='w-full md:h-16 h-14 bg-secondary flex justify-center items-center'>
        <p className='text-white'>Your Header Content</p>
      </div>

      <div className='w-full h-12 flex justify-center items-center gap-2 pl-8 md:pl-0 bg-pink-600 text-white'>
        <FaMapMarkerAlt className='md:text-2xl text-xl' />
        <h2 className='md:text-sm text-xs font-medium'>
          Discover More: Explore the Latest Events and Experiences in Your City!
        </h2>
      </div>

      <div className='w-full h-full flex flex-col md:flex-row bg-primary text-white'>
        <div className='md:px-44 px-8 py-7 md:ml-40'>
          <h1 className='text-3xl md:text-5xl font-korolev font-bold pb-5'>{userDatass.fName} {userDatass.lName} </h1>
          <p>{userDatass.emilsss}</p>
        </div>
        <div className='md:px-44 px-8 py-7 flex flex-col md:flex-row md:items-center'>
          <button className='border border-gray-600 text-sm p-2 px-4 rounded-md font-korolev hover:shadow-xl hover:shadow-slate-800 mb-4 md:mb-0'
            onClick={() => handleTabClick('editProfile')}>
            EDIT PROFILE
          </button>
          <button className='border border-gray-600 text-sm p-2 px-4 rounded-md font-korolev md:ml-4 hover:shadow-xl hover:shadow-slate-800'
            onClick={handleLogout}>
            SIGN OUT
          </button>
        </div>
      </div>

      <div>
        <ul className="flex justify-center text-lg gap-2 md:gap-4 border-b border-gray-200">
          <li
            className={`p-2.5 font-korolev text-sm md:text-lg font-semibold cursor-pointer ${activeTab === 'editProfile' ? 'border-b-2 border-sky-500' : ''}`}
            onClick={() => handleTabClick('editProfile')}
          >
            Edit Profile
          </li>
          <li
            className={`p-2.5 font-korolev text-sm md:text-lg font-semibold cursor-pointer ${activeTab === 'tickets' ? 'border-b-2 border-sky-500' : ''}`}
            onClick={() => handleTabClick('tickets')}
          >
            Tickets
          </li>
        </ul>

        <div className="p-4">
          {activeTab === 'editProfile' &&
            <div className='flex justify-center'>
              <div className='md:w-2/5 w-full py-4'>
                <p className='text-xs md:text-sm font-semibold font-korolev text-third'>
                  Please update your account details below
                </p>
                <div className='my-4 flex flex-col md:flex-row gap-4'>
                  <input
                    type="text"
                    className='border p-1.5 rounded-md w-full md:w-64'
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder='First Name' />
                  <input
                    type="text"
                    className='border p-1.5 rounded-md w-full md:w-64'
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder='Last Name' />
                </div>
                <div className='my-4'>
                  <input
                    type="email"
                    className='border p-1.5 rounded-md w-full md:w-64'
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder='Email' />
                </div>
                <div className='my-4'>
                  <button
                    className='bg-sky-500 text-white p-2 px-4 rounded-md'
                    onClick={handleEditProfile}>
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          }
          {activeTab === 'tickets' && (
            <div className="p-6 text-center">
              {localStorage.getItem('selectedEvents') ? (
                // If there are purchased events in localStorage
                <div className="flex flex-col items-center justify-center">
                  <p className="text-lg font-semibold text-gray-600">Your Purchased Tickets</p>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full md:px-44">
                    {/* Loop through the stored events and display their details */}
                    {JSON.parse(localStorage.getItem('selectedEvents')).map((event) => (
                      <Link to={`/trendDetails/${event.id}`}><div
                        key={event.id}
                        className="p-4 border rounded-md bg-gray-100 shadow-md flex flex-col justify-center items-center"
                      >
                        <img
                          src={event.image}
                          alt={event.title}
                          className="w-32 h-32 object-cover mb-4 rounded-md"
                        />
                        <p className="text-xl font-semibold">{event.title}</p>
                        <p className="text-gray-600">Genre: {event.genre}</p>
                        <p className="text-gray-600">
                          Location: {event.location} | {event.city}
                        </p>
                        <p className="text-gray-600">
                          Date: {formatDate(event.date)}
                        </p>
                        <p className="text-gray-600">
                          <FaIndianRupeeSign className="inline" /> {event.price} onwards
                        </p>
                      </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                // If no events are found in localStorage
                <div className="flex flex-col items-center justify-center">
                  <MdEventBusy className="text-gray-400 w-16 h-16 mb-4" />
                  <p className="text-lg font-semibold text-gray-600">No tickets found.</p>
                  <p className="text-gray-500">
                    You haven’t booked any tickets yet. Start exploring events and book your favorite shows now!
                  </p>
                </div>
              )}
            </div>
          )}



        </div>
      </div>
    </>
  );
};

export default Profile;
