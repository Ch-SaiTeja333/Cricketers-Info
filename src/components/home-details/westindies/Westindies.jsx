import React from 'react'
import {Outlet,Link} from 'react-router-dom'
function Westindies() {
  return (
    <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link  to="westindiesbatters">WEST-INDIES-BATTERS</Link>
        </li>
         <li>
          <Link  to="westindiesbowlers">WEST-INDIES-BOWLERS</Link>
        </li>
         <li>
          <Link  to="westindiesallrounders">WEST-INDIES-ALL-ROUNDERS</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Westindies
