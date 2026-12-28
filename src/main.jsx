import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from 'react'
import viteLogo from './assets/vite.svg'
import RBU from './assets/finallogo.webp'


// let myElement=<a href=" https://rbunagpur.in/"> This is Ramdeobaba University </a>

// let myElement = <img src={viteLogo} alt='Vite Logo'></img>

// let myElement = <img src={RBU} alt='RBU Logo'></img>

// let myElement =
// <table border='1'>
// <caption><b> A2 Stdents </b></caption>
// <tr bgcolor='red'>
//   <th>Sr. no.</th>
//   <th>Name</th>
//   <th>Batch</th>
//   <th>Roll no.</th>
// </tr>
// <tr bgcolor='yellow'>
//   <td>1.</td>
//   <td>Roushan Kumar</td>
//   <td>B4</td>
//   <td>61</td>
// </tr>
// <tr bgcolor='yellow'>
//   <td>2.</td>
//   <td>Atharva Yadav</td>
//   <td>B4</td>
//   <td>58</td>
// </tr>
// <tr bgcolor='yellow'>
//   <td>3.</td>
//   <td>Pratiksha Jain</td>
//   <td>B3</td>
//   <td>45</td>
// </tr>
// <tr bgcolor='yellow'>
//   <td>4.</td>
//   <td>Akshar Jain</td>
//   <td>B1</td>
//   <td>02</td>
// </tr>
// </table>

let a=20, b=10
let myElement=<p>{a==20 && b<=10?"Ramu" : "Shyamu"}</p>


createRoot(document.getElementById('root')).render(
  myElement
  // <StrictMode>
  //   <App />
  // </StrictMode>,
)
