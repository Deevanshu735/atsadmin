import React from 'react'
import UserData from './UserData.js';
import { Container, Row, Col, Card, Dropdown, DropdownButton } from "react-bootstrap";
import UserInternalData from './UserInternalData.js';
import Calender from './Calender.js';
// import { Container, Row, Col, Card, Dropdown, DropdownButton } from "react-bootstrap";
import Navbar from "../Pages/Navbar.js"
import './Calendarpage.css'
function CalenderPage() {
  return (

    <Container fluid className='m-0 p-0'>

      <UserData />

      <Calender />
    </Container>
  )
}

export default CalenderPage