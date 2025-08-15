import React from 'react';
import Header from './Header';
import Footer from './Footer';
import {Outlet} from 'react-router';

function RootLayout() {
  return (
    <div className='container-fliud'>
      <Header></Header> 
      {/* body */}
      <div>
        <Outlet></Outlet>
      </div>
      {/* <Footer></Footer> */}
    </div>
  )
}

export default RootLayout
