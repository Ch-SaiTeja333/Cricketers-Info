import React from 'react'
import IndiaBatters from './IndiaBatters';
import IndiaBowlers from './IndiaBowlers';
import IndiaAllRounders from './IndiaAllRounders';

import {Link,Outlet} from 'react-router-dom';
function India() {
  return (
    <div className='container pt-3'>
        <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
          <li>
            <Link  to="indiabatters">INDIA-BATTERS-LIST</Link>
          </li>
           <li>
            <Link to="indiabowlers">INDIA-BOWLERS-LIST</Link>
          </li>
           <li>
            <Link to="indiaallrounders">INDIA-ALL-ROUNDERS-LIST</Link>
          </li>
        </ul>
        <Outlet></Outlet>
    </div>
  )
}

export default India
