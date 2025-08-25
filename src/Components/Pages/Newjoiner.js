import React, { useEffect, useState } from "react";
import { Container, Row, Card, Col, Image } from "react-bootstrap";
import "../styles/main.css";
import { app } from "../../firebase"; // Import the Firestore instance
import { collection, getDocs, getFirestore } from "firebase/firestore";
import { firestore } from "../../firebase";
import employees from "../assest/images/user4 2.png";
import user1 from "../assest/images/user1 1.png";

export default function Newjoiner() {
  const row4card1style = {
    borderRadius: "10px",
    border: "none",
    padding: "2px",
    color: "black",
    background: "#F3F6F9",
  };

  const row4cardstyle = {
    borderRadius: "10px",
    color: "black",
    margin: "7px 0px  ",
  };

  const row4card2style = {
    border: "1px solid white",
    borderRadius: "10px",
    padding: "5px",
  };

  const row4card3style = {
    borderRadius: "10px",
    padding: "5px",
    border: "none",
    color: "black",
    background: "#FFEEE7",
  };

  // New Joiner Candidate
  const [candidates, setCandidates] = useState([]);
  const [expandedIndex, setExpandedIndex] = useState(null); // Track expanded index

  // Function to format date as 'dd-month_name-yyyy'
  const formatDate = (timestamp) => {
    const date = new Date(timestamp.seconds * 1000);
    const day = String(date.getDate()).padStart(2, "0"); // Ensure two-digit day
    const month = date.toLocaleString("default", { month: "long" }); // Full month name
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  // Fetch candidates data from Firebase
  const fetchCandidates = async () => {
    try {
      const db = getFirestore(app);
      const querySnapshot = await getDocs(collection(db, "faculty"));

      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Set the fetched candidates data to state
      setCandidates(data);
    } catch (error) {
      console.error("Error fetching candidates data: ", error);
    }
  };

  // Effect to fetch data when the component mounts
  useEffect(() => {
    fetchCandidates(); // Fetch data from Firestore
  }, []);

  const handleNameClick = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index); // Toggle the full name visibility
  };

  return (
    <Container className="m-0 py-1 px-3" fluid>
      <Row className="my-1" xs={12} lg={12}>
        <Col className="p-0" xs={9} lg={10} md={9}>
          {" "}
          <h5 className="mainh" style={{ margin: "0px" }}>
            New Joiner Candidate
          </h5>
        </Col>
        <Col className="mr-0 p-0" xs={3} lg={2} md={3}>
          <span
            style={{
              fontSize: "15px",
              fontWeight: "400px !important",
              color: "rgba(0, 0, 0, 0.75)",
              verticalAlign: "middle",
            }}
          >
            <a
              style={{
                color: "rgba(0, 110, 190, 1)",
                textDecoration: "underline",
                textAlign: "center",
                display: "block",
                fontWeight: "400px !important",
              }}
              href="##"
            >
              View All
            </a>
          </span>
        </Col>
      </Row>
      <Card style={{ border: "none", marginTop: "20px" }}>
        <Row className="newjoiner">
          {candidates.slice(0, 3).map((faculty, index) => (
            <Card
              key={index}
              className={`row4card${index + 1}`}
              style={
                index === 0
                  ? row4card1style
                  : index === 1
                    ? row4card2style
                    : row4card3style
              }
            >
              <Row xs={12} md={12} lg={12} sm={12}>
                <Col
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    height: "50px",
                  }}
                  xs={3}
                  sm={2}
                  lg={2}
                  md={1}
                >
                  {/* Different image for the center card */}
                  <Image
                    className="iconimgs"
                    src={index === 1 ? employees : user1}
                    roundedCircle
                  />
                </Col>
                <Col
                  style={{ alignContent: "center" }}
                  xs={9}
                  sm={10}
                  lg={10}
                  md={11}
                >
                  <span
                    className="fontsize3"
                    onClick={() => handleNameClick(index)} // Handle name click
                    style={{ cursor: "pointer" }}
                  >
                    {expandedIndex === index
                      ? faculty.Name
                      : faculty.Name.length > 15
                        ? `${faculty.Name.slice(0, 15)}...`
                        : faculty.Name}
                  </span>
                  <br />
                  <span className="fontsize2">ID - {faculty.EmployeeID}</span>
                </Col>
              </Row>
            </Card>
          ))}
        </Row>
      </Card>
    </Container>
  );
}
