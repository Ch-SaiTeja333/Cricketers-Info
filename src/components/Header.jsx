import React from 'react'
import {Link} from 'react-router';
import 'bootstrap/dist/css/bootstrap.min.css';
function Header() {
  return (
      <div className='text-center p-1' >
        <h3  className='fw-bold text-uppercase' style={{color:"hsla(125, 94%, 49%, 1.00)"}}><i>Cricketrs-Info</i></h3>
      </div>
  )
}

export default Header
