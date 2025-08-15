import React from 'react'
import {Outlet,Link} from 'react-router-dom'
function Pakistan() {
  return (
   <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link to="pakistanbatters">PAKISTAN-BATTERS</Link>
        </li>
         <li>
          <Link to="pakistanbowlers">PAKISTAN-BOWLERS</Link>
        </li>
         <li>
          <Link to="pakistanallrounders">PAKISTAN-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Pakistan
