import { useState } from "react";
import { Container, Row, Col, Nav, Offcanvas, Image } from "react-bootstrap";
import {
  FaFacebook,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Dashboardsquare from "../assest/images/dashboard-square-01.png";
import usergroup from "../assest/images/Group 1000004394.png";
import vectoor from "../assest/images/Vectoor.png";
import leaves from "../assest/images/icon.png";
import verification from "../assest/images/Group 1000004368.png";
import calendar from "../assest/images/calendar-01.png";
import ycalendar from "../assest/images/ycalendar-01.png";
import Company from "../assest/images/file-01.png";
import how from "../assest/images/how.png";
import group from "../assest/images/Group.png";
import offer from "../assest/images/Group 21.png";
import payroll from "../assest/images/cash-01.png";
import monthly from "../assest/images/monthly.png";
import logout from "../assest/images/logout-03.png";
import hr from "../assest/images/Group 25.png";
import prejoinee from "../assest/images/user-group.png";
import precre from "../assest/images/precre.png";
import Employeelist from "./Employeelist";
import Dashboard from "./Dashboard";
import "../styles/main.css";
import React from "react";
import OurBlogs from "./OurBlogs";
import CalenderPage from "../Calender/CalenderPage";
import arthtech from "../assest/images/Arthtech.png";
import Navbar from "./Navbar";

export default function Sidebar() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("dashboard");

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);

  // main offcanvas
  const [isopen, setIsopen] = useState("false");
  const toggle = () => setIsopen(!isopen);

  // offcanvas handling
  const [showOffcanvas, setShowOffcanvas] = useState(false);
  const handleToggleOffcanvas = () => setShowOffcanvas(!showOffcanvas);

  // // active link management
  const navLinks = document.querySelectorAll(".list-item");

  // Add click event listeners
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      // Remove 'active' class from all links and their icons
      navLinks.forEach((item) => {
        item.classList.remove("active");
        const icon = item.querySelector(".icon");
        if (icon) {
          icon.classList.remove("active");
        }
      });

      // Add 'active' class to the clicked link and its icon
      link.classList.add("active");
      const icon = link.querySelector(".icon");
      if (icon) {
        icon.classList.add("active");
      }
    });
  });


  const msidebartext = {
    display: "flex",
  };

  const msidebarfont = {
    fontSize: " 1.7rem",
    alignItems: "center",
    fontWeight: "normal",
  };

  const mlogo = {
    fontSize: " 1.rem",
    alignItems: "center",
    fontWeight: "normal",
    marginLeft: "0px",
    cursor: "pointer",
  };

  const menuItems = [
    { section: "dashboard", label: "Dashboard", image: Dashboardsquare },
    { section: "employeelist", label: "Employee List", image: usergroup },
    {
      section: "devteamattendence",
      label: "Dev Team Attendance",
      image: vectoor,
    },
    {
      section: "salesteamattendence",
      label: "Sales Team Attendance",
      image: vectoor,
    },
    { section: "leaves", label: "Leaves", image: leaves },
    {
      section: "employeeverification",
      label: "Employee Verification",
      image: verification,
    },
    { section: "monthlycalendar", label: "Monthly Calendar", image: calendar },
    { section: "yearlycalender", label: "Yearly Calendar", image: ycalendar },
    { section: "companypolicy", label: "Company Policy", image: Company },
    { section: "howtouse", label: "How To Use", image: how },
    {
      section: "ourblogs",
      label: "Our Website Blogs",
      image: group,
      hr: <hr style={{ border: "1px solid  #DBE0E5", opacity: 0.4 }} />,
    },
    { section: "offerletter", label: "Offer Letter", image: offer },
    { section: "payroll", label: "Payroll", image: payroll },
    {
      section: "salarycalculation",
      label: "Monthly Salary Sheet",
      image: logout,
    },
    {
      section: "monthlysalarysheet",
      label: "Monthly Salary Sheet",
      image: monthly,
    },
    {
      section: "logout",
      label: "Logout",
      image: logout,
      hr: <hr style={{ border: "1px solid  #DBE0E5", opacity: 0.4 }} />,
      className: "log",
    },
    { section: "hrcandidate", label: "HR-Candidate-Data", image: hr },
    { section: "prejoineeelist", label: "Pre-Joinee-List", image: prejoinee },
    {
      section: "prejoineecredentials",
      label: "Pre-Joinee-Credentials",
      image: precre,
    },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard />;
      case "employeelist":
        return <Employeelist />;
      case "ourblogs":
        return <OurBlogs />;
      case "monthlycalendar":
        return <CalenderPage />;
      case "logout":
        navigate("/");
        return null;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Container fluid>
      <Row xs={12} sm={12} lg={12} md={12}>
        {/* Sidebar Navigation */}
        {/*  for small screens */}

        {/* Main Sidebar for Medium and Large screens */}
        <Col
          xs={12}
          sm={12}
          md={12}
          lg={isopen ? 2 : 0} // Sidebar visible when isopen is true
          className="d-none d-sm-none d-lg-block p-0"
        >
          <Row xs={12} lg={12} md={12} sm={12}>
            <Col
              className="p-0"
            // md={isopen ? 8 : 0}
            // lg={isopen ? 9 : 0}
            // sm={isopen ? 9 : 0}
            // xs={isopen ? 9 : 0}
            >
              <Image
                style={{
                  maxHeight: "45px",
                  display: isopen ? "block" : "none",
                  margin: "25px auto",
                }}
                src={arthtech}
              />
            </Col>
          </Row>

          <Nav
            style={{ padding: "5px" }}
            className="flex-column mt-2 m-lg-0 sidebar"
          >
            <Nav.Link
              className={`list-item ${activeSection === "dashboard" ? "active" : ""}`}
              onClick={() => setActiveSection("dashboard")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={Dashboardsquare}
              />{" "}
              <span style={msidebartext}>Dashboard</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("employeelist")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={usergroup}
              />{" "}
              <span style={msidebartext}>Employee List</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("devteamattendence")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={vectoor}
              />{" "}
              <span style={msidebartext}>Dev Team Attendance</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("salesteamattendence")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={vectoor}
              />{" "}
              <span style={msidebartext}>Sales Team Attendance</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("leaves")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={leaves}
              />{" "}
              <span style={msidebartext}> Leaves</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("employeeverification")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={verification}
              />{" "}
              <span style={msidebartext}> Employee Verification</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("monthlycalendar")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={calendar}
              />{" "}
              <span style={msidebartext}> Monthly Calendar</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("yearlycalender")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={ycalendar}
              />{" "}
              <span style={msidebartext}> Yearly Calendar</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("companypolicy")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={Company}
              />{" "}
              <span style={msidebartext}> Company Policy</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("howtouse")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={how}
              />{" "}
              <span style={msidebartext}> How To Use</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("ourblogs")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={group}
              />{" "}
              <span style={msidebartext}> Our Website Blogs</span>
            </Nav.Link>
            <hr style={{ border: "1px solid #DBE0E5", opacity: "0.4" }} />
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("offerletter")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={offer}
              />{" "}
              <span style={msidebartext}> Offer Letter</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("payroll")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={payroll}
              />{" "}
              <span style={msidebartext}> Payroll</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("salarycalculation")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={monthly}
              />{" "}
              <span style={msidebartext}> Monthly Salary Sheet</span>
            </Nav.Link>
            <Nav.Link
              className="list-item "
              onClick={() => setActiveSection("/")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={logout}
              />{" "}
              <span style={msidebartext}> Logout</span>
            </Nav.Link>
            <hr style={{ border: "1px solid #DBE0E5", opacity: "0.4" }} />
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("hrcandidate")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={hr}
              />{" "}
              <span style={msidebartext}> HR-Candidate-Data</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("prejoineelist")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={prejoinee}
              />{" "}
              <span style={msidebartext}> Pre-Joinee-List</span>
            </Nav.Link>
            <Nav.Link
              className="list-item"
              onClick={() => setActiveSection("prejoineecredentials")}
            >
              <Image
                className="icon"
                style={{ ...msidebarfont, marginRight: "0.4rem" }}
                src={precre}
              />{" "}
              <span style={msidebartext}> Pre-Joinee-Credentials</span>
            </Nav.Link>
            <Nav.Link className="my-3">
              <Row
                style={mlogo}
                className="gap-1"
                sm={12}
                md={12}
                lg={12}
                xs={12}
              >
                <Col lg={isopen ? 2 : 12} className="fontstyle">
                  <div
                    style={{ backgroundColor: "#4267B2" }}
                    className="sidebaricon"
                  >
                    <FaFacebook color="white" />
                  </div>
                </Col>
                <Col lg={isopen ? 2 : 12} className="fontstyle">
                  <div
                    style={{ backgroundColor: "#0a66c2" }}
                    className="sidebaricon"
                  >
                    <FaLinkedinIn color="white" />
                  </div>
                </Col>
                <Col lg={isopen ? 2 : 12} className="fontstyle">
                  <div
                    style={{ backgroundColor: "#FF0000" }}
                    className="sidebaricon"
                  >
                    <FaYoutube color="white" />
                  </div>
                </Col>
                <Col lg={isopen ? 2 : 12} className="fontstyle">
                  <div
                    style={{
                      backgroundImage:
                        "linear-gradient(to right,#f9ce34,#ee2a7b, #6228d7)",
                    }}
                    className="sidebaricon"
                  >
                    <FaInstagram color="white" />
                  </div>
                </Col>
              </Row>
            </Nav.Link>
          </Nav>
        </Col>

        {/* offcanvas Content */}
        <Col
          style={{ backgroundColor: "#F4F7FA" }}
          className="renderContent"
          xs={12}
          sm={12}
          md={12}
          lg={isopen ? 10 : 12}
        >
          <Row style={{ position: "relative" }} className="m-0 p-0  p-lg-2">
            <Navbar
              onToggle={toggle}
              onToggleOffcanvas={handleToggleOffcanvas}
            />
            <Col className="d-block d-md-none p-0 m-0 ">
              <Offcanvas
                style={{ marginTop: "62px", zIndex: 1040 }}
                className="offcanvas d-lg-none custom-offcanvas "
                show={showOffcanvas}
                onHide={handleToggleOffcanvas}
              >
                <Nav className="flex-column mt-4 offsidebar ">
                  {menuItems.map((item, index) => (
                    <React.Fragment key={index}>
                      <Nav.Link
                        style={item.style}
                        className={`list-item ${activeSection === item.section ? "active" : ""}`}
                        onClick={() => {
                          setActiveSection(item.section);
                          setShowOffcanvas(false); // Close the Offcanvas
                        }}
                      >
                        <img
                          className="icon"
                          src={item.image}
                          alt={item.label}
                          style={{
                            width: "20px",
                            height: "20px",
                            marginRight: "10px",
                          }}
                        />
                        <span>{item.label}</span>
                      </Nav.Link>
                      {item.hr}
                    </React.Fragment>
                  ))}
                  {/* Social Media Links */}
                  <Nav.Link className="my-3">
                    <Row className="gap-1 text-center" xs={12}>
                      <Col xs={2} className="fontstyle">
                        <div
                          style={{ backgroundColor: "#4267B2" }}
                          className="sidebaricon"
                        >
                          <FaFacebook color="white" />
                        </div>
                      </Col>
                      <Col xs={2} className="fontstyle">
                        <div
                          style={{ backgroundColor: "#0a66c2" }}
                          className="sidebaricon"
                        >
                          <FaLinkedinIn color="white" />
                        </div>
                      </Col>
                      <Col xs={2} className="fontstyle">
                        <div
                          style={{ backgroundColor: "#FF0000" }}
                          className="sidebaricon"
                        >
                          <FaYoutube color="white" />
                        </div>
                      </Col>
                      <Col xs={2} className="fontstyle">
                        <div
                          style={{
                            backgroundImage:
                              "linear-gradient(to right,#f9ce34,#ee2a7b, #6228d7)",
                          }}
                          className="sidebaricon"
                        >
                          <FaInstagram color="white" />
                        </div>
                      </Col>
                    </Row>
                  </Nav.Link>
                </Nav>
              </Offcanvas>
            </Col>
          </Row>
          <Row
            className={`main-content ${showOffcanvas ? "blur" : ""}`}
            style={{ padding: "0px 15px", margin: "0px" }}
          >
            {" "}
            {renderContent()}
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
