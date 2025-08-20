import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';

const TokenComponent = () => {

    let token = sessionStorage.getItem("token");
  return (
    <>
      {token ? <Outlet/> : <Navigate to=""/>}
    </>
  )
}

export default TokenComponent
