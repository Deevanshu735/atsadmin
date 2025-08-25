import React, { useEffect, useState } from "react";
import { Container, Row, Card, Col } from "react-bootstrap";
import { SlCalender } from "react-icons/sl";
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

export default function Upcomingholidays() {
  const row3c = {
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    backgroundColor: "#FFFFFF",
    height: "329px",
    padding: "15px 10px",
    borderRadius: "10px",
    margin: "20px 0px 20px 0px",
  };

  const row3cardstyle = {
    borderRadius: "10px",
    border: "none",
    color: "white",
    backgroundColor: "#009EFB",
    padding: "7px",
    margin: "20px 0px ",
  };

  const iconstyle = {
    color: "white",
    fontSize: "2rem",
    margin: "8px",
  };

  //Holiday
  const [holiday, setHoliday] = useState([]);

  useEffect(() => {
    // Fetch holiday data from Firestore when the component is mounted
    const fetchHoliday = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, "holidays"));
        const holidayData = querySnapshot.docs.map((doc) => doc.data());
        setHoliday(holidayData);
      } catch (error) {
        console.error("Error fetching holidays: ", error);
      }
    };

    fetchHoliday();
  }, []);
  return (
    <Container className="m-0 p-0" fluid>
      <Row style={row3c}>
        <Row className="m-0" xs={12} lg={12}>
          <Col xs={9} lg={9} className="p-0">
            {" "}
            <h5 className="mainh" style={{ margin: "0px", }}>
              Upcoming Holidays
            </h5>
          </Col>
          <Col className="m-0 p-0" xs={3} lg={3}>
            <span
              style={{
                fontSize: "15px",
                fontWeight: "400px !important",
                color: "rgba(0, 0, 0, 0.75)",
                verticalAlign: "middle",
              }}
            >
              <a className="p-0 m-0"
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
        <div>
          {holiday.map((holiday, index) => (
            <Card style={row3cardstyle} key={index}>
              <Row xs={12} md={12} lg={12} sm={12}>
                <Col xs={2} sm={2} lg={2} md={1}>
                  <SlCalender style={iconstyle} />
                </Col>
                <Col xs={10} sm={10} lg={10} md={11}>
                  {holiday.name.charAt(0).toUpperCase() + holiday.name.slice(1)}
                  <br />
                  <span className="fontsize2">{holiday.date}</span>
                </Col>
              </Row>
            </Card>
          ))}
        </div>
      </Row>
    </Container>
  );
}
