import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Image } from "react-bootstrap";
import employee from "../assest/images/user5.png";
import attendence from "../assest/images/Group 45.png";
import img7 from "../assest/images/image.png";
import "../styles/main.css";

// firebase connection
import { app } from "../../firebase"; // Import the Firestore instance
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
} from "firebase/firestore";
import { firestore } from "../../firebase";
import Position from "./Position";
import Upcomingholidays from "./Upcomingholidays";
import Newjoiner from "./Newjoiner";
import Tablee from "./Tablee";

export default function Dashboard() {
  // styles
  const card1 = {
    backgroundImage: "linear-gradient(to right,#0363E8,#7DAFF3)",
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    border: "none",
    color: "white",
    fontSize: "clamp(12px,1vw,15px)",
    padding: "10px",
    margin: "12px 0px 0px 0px",
    height: "130px",
    justifyContent: "space-around",
    borderRadius: "10px",
  };

  const card2 = {
    backgroundImage: "linear-gradient(to right,#F66B2E ,#EFA55E )",
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    border: "none",
    color: "white",
    fontSize: "clamp(12px,1vw,15px)",
    padding: "10px",
    margin: "12px 0px 0px 0px",
    height: "130px",
    justifyContent: "space-around",
    borderRadius: "10px",
  };

  const card3 = {
    backgroundImage: "linear-gradient(to right,#039767 ,#49D5A8)",
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    border: "none",
    color: "white",
    fontSize: "clamp(12px,1vw,15px)",
    padding: "10px",
    margin: "12px 0px 0px 0px",
    height: "130px",
    justifyContent: "space-around",
    borderRadius: "10px",
  };

  // blank box
  const blankbox = {
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    backgroundColor: "#FFFFFF",
    margin: "25px 0px 20px 0px ",
    padding: "10px",
    height: "335px",
    overflowY: "auto",
    alignItems: "start",
    borderRadius: "10px",
  };
  const row2c = {
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    backgroundColor: "#FFFFFF",
    margin: "25px 0px 20px 0px ",
    padding: "10px 15px ",
    height: "375px",
    alignItems: "start",
    borderRadius: "10px",
  };

  const row2Table = {
    width: "100%",
    height: "100%",
    margin: "0px",
  };

  const row4cardstyle = {
    borderRadius: "10px",
    color: "black",
    margin: "10px 0px 7px 0px   ",
  };
  const row4c = {
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    margin: "20px 0px 20px 0px ",
    padding: "10px",
    height: "65%",
    alignItems: "start",
    borderRadius: "10px",
  };


  const imgstyle = {
    width: "60px",
    height: "60px",
    objectFit: "cover",
    margin: "5px 5px 5px 0px ",
  };

  // table handling
  const [showAll, setShowAll] = useState(false);

  // Toggle to show all employees
  const toggleShowAll = () => {
    setShowAll(!showAll);
  };

  // Firebase handling
  // main 3 cards

  const [totalEmployees, setTotalEmployees] = useState(0);
  const [facultyData, setFacultyData] = useState([]);
  const [attendanceData, setAttendanceData] = useState({
    checkIn: 0,
    checkOut: 0,
    leaves: 0,
  });
  const [error, setError] = useState(null);

  const userId = "YHP5neJWtHJ2o5Ti5yhS";
  const userId2 = "sBUgTTi5AE6aJdoudDIB";

  // Fetch the number of employees from Firestore on component mount
  useEffect(() => {
    const fetchTotalEmployees = async () => {
      try {
        const db = getFirestore(app);
        const querySnapshot = await getDocs(collection(db, "faculty"));
        try {
          const docSnap = await getDocs(querySnapshot);
          const data = docSnap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setFacultyData(data);
        } catch (error) {
          setError("Failed to load faculty data.");
          console.log(error);
        }
        setTotalEmployees(querySnapshot.size); // Get the number of employees
      } catch (error) {
        console.error("Error fetching data from Firestore: ", error);
      }
    };

    // Fetch attendance data for a specific user
    const fetchAttendanceData = async () => {
      try {
        const db = getFirestore(app);
        const docRef = doc(db, "faculty", userId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setAttendanceData({
            checkIn: data.checkIn || 0,
            checkOut: data.checkOut || 0,
            leaves: data.leaves || 0,
          });
        } else {
          console.log("No attendance data found for this user.");
        }
      } catch (error) {
        console.error("Error fetching attendance data: ", error);
      }
    };

    fetchTotalEmployees();
    fetchAttendanceData();
  }, []); // Empty dependency array ensures this runs only once when the component mount

  //blog
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    // Fetch blog data from Firestore when the component mounts
    const fetchBlogs = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "blogs"));
        const blogData = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          const timestamp = data.timestamp; // Assuming timestamp field exists in your Firestore document
          const date = timestamp ? timestamp.toDate() : null; // Convert timestamp to JavaScript Date object
          return { ...data, formattedDate: date };
        });
        setBlogs(blogData); // Set the fetched data in state
      } catch (error) {
        console.error("Error fetching blogs: ", error);
      }
    };

    fetchBlogs(); // Call the fetch function
  }, []); // Empty dependency array to run only once when the component mounts


  return (
    // Dashboard Navbar
    <Container style={{ margin: "0px", padding: "0px", height: "auto" }} fluid>
      {/* 3 card  */}
      <Container className="m-0 p-0" fluid>
        <Row xs={12} sm={12} md={12} lg={12}>
          <Col md={4} xs={12} lg={4} sm={12}>
            <Card sm={4} style={card1}>
              <Row xs={12} sm={12} md={12} lg={12}>
                <Col xs={9} sm={9} lg={9} md={8}>
                  <h4>Employees</h4>
                  <h5> {totalEmployees}/55</h5>
                </Col>
                <Col xs={3} sm={3} lg={3} md={4}>
                  <Image className="iconimgs" src={employee} roundedCircle />
                </Col>
              </Row>
            </Card>
          </Col>
          <Col md={4} xs={12} lg={4} sm={12}>
            <Card sm={4} style={card2}>
              <Row xs={12} sm={12} md={12} lg={12}>
                <Col xs={9} sm={9} lg={9} md={8}>
                  <h4>Employees</h4>
                  <h5>Attendance</h5>
                </Col>
                <Col xs={3} sm={3} lg={3} md={4}>
                  <Image className="iconimgs" src={attendence} roundedCircle />
                </Col>
              </Row>
            </Card>
          </Col>
          <Col md={4} xs={12} lg={4} sm={12}>
            <Card sm={4} style={card3}>
              <Row lg={12}>
                <Col xs={10} sm={10} lg={10} md={10}>
                  <h5>Check In</h5>
                  <h5>Check Out</h5>
                  <h5>Leaves</h5>
                </Col>
                <Col xs={2} sm={2} lg={2} md={2}>
                  <h5>{attendanceData.checkIn}</h5>
                  <h5>{attendanceData.checkOut}</h5>
                  <h5>{attendanceData.leaves}</h5>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Employee list */}
      <Row xs={12} lg={12} md={12} sm={12}>
        <Col xs={12} lg={7} md={12} sm={12}>
          <Tablee />

          {/* Open position */}
          <Row xs={12} className="row2c open" style={row2c}>
            <p className="mainh" style={{ margin: "0px" }}>
              Open Position
            </p>
            <Position />
          </Row>
          <Row className="row2c d-none d-lg-block" style={blankbox}></Row>
        </Col>

        {/* upcoming holidays  */}
        <Col xs={12} sm={12} md={12} lg={5}>
          <Upcomingholidays />
          {/* new Joiner Candidate  */}
          <Row className="row4c px-3 " style={row4c}>
            <Newjoiner />

            <hr style={{ margin: "15px 0px", border: "1px dotted black", padding: "0px" }} />
            {/* our recent blogs */}
            <Row style={{ position: "relative" }} className="my-lg-2 my-md-2 py-lg-2 py-lg-2 m-0 p-0  " xs={12} lg={12}>
              <Col className="p-0" xs={9} lg={10}>
                {" "}
                <h5 className="mainh" style={{ margin: "0px", padding: "0px" }}>
                  Our Recent Blogs
                </h5>
              </Col>
              <Col className="mr-0 p-0" xs={3} lg={2}>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: "400px !important",
                    color: "rgba(0, 0, 0, 0.75)",
                    verticalAlign: "middle",
                  }}
                >
                  <a
                    className="link "
                    style={{
                      color: "rgba(0, 110, 190, 1)",
                      textDecoration: "underline",
                      textAlign: "center",
                      display: "block",
                      fontWeight: "400px !important",
                    }}
                    href="/"
                  >
                    View All
                  </a>
                </span>
              </Col>
            </Row>
            {/* <Row className="d-none d-md-flex d-lg-flex gap-1 m-0 py-2 flex-row flex-wrap">
              {blogs.slice(0, 3).map((blog, index) => (
                <Card style={row4cardstyle} key={index} className="py-2">
                  <Row xs={12} md={12} lg={12} sm={12}>
                    <Col xs={3} sm={2} lg={2} md={1}>
                      <Image style={imgstyle} src={blog.image} rounded />
                    </Col>
                    <Col
                      style={{ alignContent: "center" }}
                      xs={9}
                      sm={10}
                      lg={10}
                      md={11}
                    >
                      <p style={{ lineHeight: "18px" }} className="content-truncate fontsize6 p-none p-md-2 p-lg-0">
                        {blog.content}
                      </p>
                      <p
                        style={{
                          fontWeight: "300",
                          fontSize: "12px",
                          lineHeight: "14.88px",
                          letterSpacing: "2%",
                          color: "rgba(0, 0, 0, 0.5)",
                          float: "right",
                        }}
                        className="m-0 p-0"
                      >
                        {blog.formattedDate
                          ? blog.formattedDate.toLocaleDateString()
                          : "No Date"}
                      </p>
                    </Col>
                  </Row>
                </Card>
              ))}
            </Row> */}
            <Row className="d-none d-md-flex d-lg-flex gap-1 m-0 py-2 flex-row flex-wrap">
              {Array.from({ length: 3 }).map((_, index) => {
                const blog = blogs[index] || {}; // Use an empty object as a fallback for missing blogs

                return (
                  <Card style={row4cardstyle} key={index} className="py-2">
                    <Row xs={12} md={12} lg={12} sm={12}>
                      <Col xs={3} sm={2} lg={2} md={1}>
                        {blog.image ? (
                          <Image style={imgstyle} src={blog.image} rounded />
                        ) : (
                          <Image style={imgstyle} src={img7} rounded />
                        )}
                      </Col>
                      <Col
                        style={{ alignContent: "center" }}
                        xs={9}
                        sm={10}
                        lg={10}
                        md={11}
                      >
                        <p
                          style={{ lineHeight: "18px" }}
                          className="content-truncate fontsize6 p-none p-md-2 p-lg-0"
                        >
                          {blog.content || "No content added"}
                        </p>
                        <p
                          style={{
                            fontWeight: "300",
                            fontSize: "12px",
                            lineHeight: "14.88px",
                            letterSpacing: "2%",
                            color: "rgba(0, 0, 0, 0.5)",
                            float: "right",
                          }}
                          className="m-0 p-0"
                        >
                          {blog.formattedDate
                            ? blog.formattedDate.toLocaleDateString()
                            : "No Date"}
                        </p>
                      </Col>
                    </Row>
                  </Card>
                );
              })}
            </Row>

            {/* for mobiles */}
            <Row
              className=" blog-card  d-block d-md-none d-lg-none d-xl-none gap-3 p-0 m-0 overflow-x-auto"
            >
              <div
                className="d-flex m-0 p-0"
                style={{
                  scrollBehavior: "smooth",
                  scrollbarWidth: "none",
                }}
              >
                {blogs.slice(0, 3).map((blog, index) => (
                  <Card
                    style={{
                      scrollbarWidth: "none !important",
                      ...row4cardstyle,
                      width: "100%", // Full width on xs screens
                      marginRight: "15px", // Add space between cards
                      flexShrink: 0, // Prevent cards from shrinking
                    }}
                    key={index}
                    className=" py-2 px-2 "
                  >
                    <Row xs={12} md={12} lg={12} sm={12}>
                      <Col xs={3} sm={2} lg={2} md={1}>
                        <Image
                          style={{ ...imgstyle, borderRadius: "12px" }}
                          src={blog.image}
                          rounded
                          fluid
                        />
                      </Col>
                      <Col
                        style={{ alignContent: "center" }}
                        xs={9}
                        sm={10}
                        lg={10}
                        md={11}
                      >
                        <p style={{ lineHeight: "18px" }} className="content-truncate fontsize6 p-none p-md-2 p-lg-0">
                          {blog.content}
                        </p>
                        <p
                          style={{
                            fontWeight: "300",
                            fontSize: "12px",
                            lineHeight: "14.88px",
                            letterSpacing: "2%",
                            color: "rgba(0, 0, 0, 0.5)",
                            float: "right",
                          }}
                          className="m-0 p-0"
                        >
                          {blog.formattedDate
                            ? blog.formattedDate.toLocaleDateString()
                            : "No Date"}
                        </p>
                      </Col>
                    </Row>
                  </Card>
                ))}
              </div>
            </Row>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
