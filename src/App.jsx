import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import RootLayout from "./components/RootLayout";
import Home from "./components/Home";

import Afganistan from "./components/home-details/afganistan/Afganistan";
import India from "./components/home-details/india/India";
import Austrilia from "./components/home-details/austrilia/Austrilia";
import England from "./components/home-details/england/England";
import Bangladesh from "./components/home-details/bangladesh/Bangladesh";
import Newzeland from "./components/home-details/newzeland/newzeland";
import Pakistan from "./components/home-details/pakistan/Pakistan";
import Southafrica from "./components/home-details/southafrica/Southafrica";
import Srilanka from "./components/home-details/srilanka/Srilanka";
import Westindies from "./components/home-details/westindies/Westindies";

import IndiaBatters from "./components/home-details/india/IndiaBatters";
import IndiaBowlers from "./components/home-details/india/IndiaBowlers";
import IndiaAllRounders from "./components/home-details/india/IndiaAllRounders";

import AfganistanBatters from "./components/home-details/afganistan/AfganistanBatters";
import AfganistanBowlers from "./components/home-details/afganistan/AfganistanBowlers";
import AfganistanAllRounders from "./components/home-details/afganistan/AfganistanAllRounders";

import AustriliaBatters from "./components/home-details/austrilia/AustriliaBatters";
import AustriliaBowlers from "./components/home-details/austrilia/AustriliaBowlers";
import AustriliaAllRounders from "./components/home-details/austrilia/AustriliaAllRounders";

import BangladeshBatters from "./components/home-details/bangladesh/BangladeshBatters";
import BangladeshBowlers from "./components/home-details/bangladesh/BangladeshBowlers";
import BangladeshAllRounders from "./components/home-details/bangladesh/BangladeshAllRounders";

import EnglandBatters from "./components/home-details/england/EnglandBatters";
import EnglandBowlers from "./components/home-details/england/EnglandBowlers";
import EnglandAllRounders from "./components/home-details/england/EnglandAllRounders";

import NewzelandAllRounders from "./components/home-details/newzeland/newzelandAllRounders";
import NewzelandBatters from "./components/home-details/newzeland/newzelandBatters";
import NewzelandBowlers from "./components/home-details/newzeland/newzelandBowlers";

import PakistanAllRounders from "./components/home-details/pakistan/PakistanAllRounders";
import PakistanBatters from "./components/home-details/pakistan/PakistanBatters";
import PakistanBowlers from "./components/home-details/pakistan/PakistanBowlers";

import SouthafricaAllRounders from "./components/home-details/southafrica/SouthafricaAllRounders";
import SouthafricaBatters from "./components/home-details/southafrica/SouthafricaBatters";
import SouthafricaBowlers from "./components/home-details/southafrica/SouthafricaBowlers";

import SrilankaBatters from "./components/home-details/srilanka/SrilankaBatters";
import SrilankaBowlers from "./components/home-details/srilanka/SrilankaBowlers";
import SrilankaAllRounders from "./components/home-details/srilanka/SrilankaAllRounders";

import WestindiesBatters from "./components/home-details/westindies/WestindiesBatters";
import WestindiesBowlers from "./components/home-details/westindies/WestindiesBowlers";
import WestindiesAllRounders from "./components/home-details/westindies/WestindiesAllRounders";

import "./App.css";
function App() {
  const browserObject = createBrowserRouter([
    {
      path: "",
      element: <RootLayout></RootLayout>,
      children: [
        {
          index: true, 
          element: <Navigate to="/home/india/indiabatters"/>,
        },
        {
          path: "home",
          element: <Home></Home>,
          children: [
            {
              path: "india",
              element: <India></India>,
              children: [
                {
                  path: "",
                  element: <Navigate to="indiabatters"></Navigate>,
                },
                {
                  path: "indiabatters",
                  element: <IndiaBatters></IndiaBatters>,
                },
                {
                  path: "indiabowlers",
                  element: <IndiaBowlers></IndiaBowlers>,
                },
                {
                  path: "indiaallrounders",
                  element: <IndiaAllRounders></IndiaAllRounders>,
                },
              ],
            },
            {
              path: "afganistan",
              element: <Afganistan></Afganistan>,
              children: [
                {
                  path: "",
                  element: <AfganistanBatters></AfganistanBatters>,
                },
                {
                  path: "afganistanbatters",
                  element: <AfganistanBatters></AfganistanBatters>,
                },
                {
                  path: "afganistanbowlers",
                  element: <AfganistanBowlers></AfganistanBowlers>,
                },
                {
                  path: "afganistanallrounders",
                  element: <AfganistanAllRounders></AfganistanAllRounders>,
                },
              ],
            },
            {
              path: "austrilia",
              element: <Austrilia></Austrilia>,
              children: [
                {
                  path: "",
                  element: <AustriliaBatters></AustriliaBatters>,
                },
                {
                  path: "austriliabatters",
                  element: <AustriliaBatters></AustriliaBatters>,
                },
                {
                  path: "austriliabowlers",
                  element: <AustriliaBowlers></AustriliaBowlers>,
                },
                {
                  path: "austriliaallrounders",
                  element: <AustriliaAllRounders></AustriliaAllRounders>,
                },
              ],
            },

            {
              path: "bangladesh",
              element: <Bangladesh></Bangladesh>,
              children: [
                {
                  path: "",
                  element: <BangladeshBatters></BangladeshBatters>,
                },
                {
                  path: "bangladeshbatters",
                  element: <BangladeshBatters></BangladeshBatters>,
                },
                {
                  path: "bangladeshbowlers",
                  element: <BangladeshBowlers></BangladeshBowlers>,
                },
                {
                  path: "bangladeshallrounders",
                  element: <BangladeshAllRounders></BangladeshAllRounders>,
                },
              ],
            },
            {
              path: "england",
              element: <England></England>,
              children: [
                {
                  path: "",
                  element: <EnglandBatters></EnglandBatters>,
                },
                {
                  path: "englandbatters",
                  element: <EnglandBatters></EnglandBatters>,
                },
                {
                  path: "englandbowlers",
                  element: <EnglandBowlers></EnglandBowlers>,
                },
                {
                  path: "englandallrounders",
                  element: <EnglandAllRounders></EnglandAllRounders>,
                },
              ],
            },

            {
              path: "newzeland",
              element: <Newzeland></Newzeland>,
              children: [
                {
                  path: "",
                  element: <NewzelandBatters></NewzelandBatters>,
                },
                {
                  path: "newzelandbatters",
                  element: <NewzelandBatters></NewzelandBatters>,
                },
                {
                  path: "newzelandbowlers",
                  element: <NewzelandBowlers></NewzelandBowlers>,
                },
                {
                  path: "newzelandAllRounders",
                  element: <NewzelandAllRounders></NewzelandAllRounders>,
                },
              ],
            },
            {
              path: "pakistan",
              element: <Pakistan></Pakistan>,
              children: [
                {
                  path: "",
                  element: <PakistanBatters></PakistanBatters>,
                },
                {
                  path: "pakistanbatters",
                  element: <PakistanBatters></PakistanBatters>,
                },
                {
                  path: "pakistanbowlers",
                  element: <PakistanBowlers></PakistanBowlers>,
                },
                {
                  path: "pakistanallrounders",
                  element: <PakistanAllRounders></PakistanAllRounders>,
                },
              ],
            },
            {
              path: "southafrica",
              element: <Southafrica></Southafrica>,
              children: [
                {
                  path: "",
                  element: <SouthafricaBatters></SouthafricaBatters>,
                },
                {
                  path: "southafricabatters",
                  element: <SouthafricaBatters></SouthafricaBatters>,
                },
                {
                  path: "southafricabowlers",
                  element: <SouthafricaBowlers></SouthafricaBowlers>,
                },
                {
                  path: "southafricaallrounders",
                  element: <SouthafricaAllRounders></SouthafricaAllRounders>,
                },
              ],
            },
            {
              path: "srilanka",
              element: <Srilanka></Srilanka>,
              children: [
                {
                  path: "",
                  element: <SrilankaBatters></SrilankaBatters>,
                },
                {
                  path: "srilankabatters",
                  element: <SrilankaBatters></SrilankaBatters>,
                },
                {
                  path: "srilankabowlers",
                  element: <SrilankaBowlers></SrilankaBowlers>,
                },
                {
                  path: "srilankaallrounders",
                  element: <SrilankaAllRounders></SrilankaAllRounders>,
                },
              ],
            },
            {
              path: "westindies",
              element: <Westindies></Westindies>,
              children: [
                {
                  path: "",
                  element: <WestindiesBatters></WestindiesBatters>,
                },
                {
                  path: "westindiesbatters",
                  element: <WestindiesBatters></WestindiesBatters>,
                },
                {
                  path: "westindiesbowlers",
                  element: <WestindiesBowlers></WestindiesBowlers>,
                },
                {
                  path: "westindiesallrounders",
                  element: <WestindiesAllRounders></WestindiesAllRounders>,
                },
              ],
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={browserObject}></RouterProvider>;
}

export default App;
