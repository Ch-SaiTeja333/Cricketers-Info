import React from 'react'
import {Link,Outlet} from 'react-router-dom';
import AustriliaBatters from './AustriliaBatters';
import AustriliaBowlers from './AustriliaBowlers';
import AustriliaAllRounders from './AustriliaAllRounders';

function Austrilia() {
  return (
     <div className='container pt-3'>
      <ul className='text-light d-flex justify-content-evenly list-unstyled india'>
        <li>
          <Link to='austriliabatters'>AUSTRILIA-BATTER-LIST</Link>
        </li>
         <li>
          <Link  to='austriliabowlers'>AUSTRILIA-BOWLERS-LIST</Link>
        </li>
         <li>
          <Link  to='austriliaallrounders'>AUSTRILIA-ALL-ROUNDERS-LIST</Link>
        </li>
      </ul>
      <Outlet></Outlet>
    </div>
  )
}

export default Austrilia
