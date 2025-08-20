import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Footer from './Footer';
import { useEffect, useState } from 'react';
import LoadingSpinner from './LoadingSpinner';
import TrendinEventDetails from './DetailsFolder/TrendinEventDetails';
import ComedyDetails from './DetailsFolder/ComedyDetails';
import ScrollToTop from './ScrollToTop';
import MusicDetails from './DetailsFolder/MusicDetails';
import Sliderdetails from './Sliderdetails';
import ViewAllComponent from './ViewAll Folder/ViewAllComponent';
import TokenComponent from './TokenComponent';
import PageNotFound from './PageNotFound';
import Profile from './Profile';
import Music from './ViewAll Folder/Music';
import Comedy from './ViewAll Folder/Comedy';
import Art from './Art';
import Drama from './Drama';
import EventDetail from './DetailsFolder/EventDetail';
import AdminTable from './AdminFolder/AdminTable';
import SearchComponent from './SearchComponent';
import ListEvent from './ListEvents/ListEvent';
import UserEventPost from './AdminFolder/UserEventPost';
import AboutUs from './FooterDetailCompo/AboutUs';
import WorkWithUs from './FooterDetailCompo/WorkWithUs';
import PrivacyPolicy from './FooterDetailCompo/PrivacyPolicy';
import TermsConditions from './FooterDetailCompo/TermsConditions';
import FAQs from './FooterDetailCompo/FAQs';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false); 
    }, 2000); 

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading ? (
        <LoadingSpinner />  
      ) : (
        
        <BrowserRouter>
        <ScrollToTop />
          <LocationBasedRouting />
        </BrowserRouter>
      )}
    </>
  );
}

function LocationBasedRouting() {
  const location = useLocation();
  const isListEventPage = location.pathname === '/list-your-events';
  const adminTable = location.pathname === "/adminTable";


  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const handleLogout = () => {
    setIsLoggedOut(true);  
  };

  return (
    <>
      {!isListEventPage && !adminTable &&  <Navbar isLoggedOut={isLoggedOut} />}
      
      <ScrollToTop />
      
      <Routes>
        <Route path='/' index element={<Home />} />
        <Route path='/trendDetails/:id' element={<TrendinEventDetails />} />
        <Route path='/comedyDetails/:id' element={<ComedyDetails />} />
        <Route path='/musicDetails/:id' element={<MusicDetails />} />
        <Route path='/eventDetails/:id' element={<EventDetail />} />
        <Route path='/sliderDetails/:id' element={<Sliderdetails />} />
        <Route path='/allEvents' element={<ViewAllComponent />} />
        <Route path='/music' element={<Music />} />
        <Route path='/comedy' element={<Comedy />} />
        <Route path='/art' element={<Art />} />
        <Route path='/drama' element={<Drama />} />
        <Route path='/profile' element={<Profile onLogout={handleLogout} />} />
        <Route path='/search' element={<SearchComponent />} />
        <Route path='/adminTable' element={<AdminTable />} />
        <Route path='/list-your-events' element={<ListEvent />} />
        <Route path='/UserEvent' element={<UserEventPost/>} />
        <Route path='/about-us' element={<AboutUs/>} />
        <Route path='/work-with-us' element={<WorkWithUs/>} />
        <Route path='/privacy-policy' element={<PrivacyPolicy />} />
        <Route path='/terms-conditions' element={<TermsConditions />} />
        <Route path='/faqs' element={<FAQs />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
      
      {!isListEventPage && !adminTable && <Footer />}
    </>
  );
}

export default App;



