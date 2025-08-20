import React from 'react';
import { Route, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const PrivateRoute = ({ element, ...rest }) => {
  const location = useLocation();
  const isListEventPage = location.pathname === '/list-your-events';
  const adminTable = location.pathname === "/adminTable";

  return (
    <>
      {!isListEventPage && !adminTable && <Navbar />}
      <Route {...rest} element={element} />
      {!isListEventPage && !adminTable && <Footer />}
    </>
  );
};

export default PrivateRoute;
