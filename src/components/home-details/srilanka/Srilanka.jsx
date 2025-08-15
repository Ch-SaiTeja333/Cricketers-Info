import React from 'react'
import {Outlet,Link} from 'react-router-dom'
function Srilanka() {
  return (
   <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link  to="srilankabatters">SRILANKA-BATTERS</Link>
        </li>
         <li>
          <Link to="srilankabowlers">SRILANKA-BOWLERS</Link>
        </li>
         <li>
          <Link  to="srilankaallrounders">SRILANKA-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Srilanka
