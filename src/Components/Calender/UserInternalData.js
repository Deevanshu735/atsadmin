
import React, { useState, useEffect } from "react";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { app } from "../../firebase";
import { Container, Row, Col, Card } from "react-bootstrap";
import './UserInternal.css';

function UserInternalData({ selectedUserId }) {
  const card1 = {
    boxShadow:
      " rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    border: "none",
    color: "black",
    fontSize: "clamp(12px,1vw,15px)",
    padding: "10px",
    margin: "12px 0px 0px 0px",
    height: "120px",
    justifyContent: "space-around",
    borderRadius: "12px",
  };

  const [employeeData, setEmployeeData] = useState({
    Name: "",
    EmployeeID: "",
    workingHours: "00.00",
    breakHours: "00.00",
    totalWorkingHours: "0",
    differenceFrom8Hrs: "00:00",
  });

  useEffect(() => {
    const fetchEmployeeData = async () => {
      if (selectedUserId) {
        const db = getFirestore(app);
        const docRef = doc(db, "faculty", selectedUserId); // Use the selected user ID
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setEmployeeData({
            Name: data.Name || "N/A",
            EmployeeID: data.EmployeeID || "N/A",
            workingHours: data.workingHours || "00.00",
            breakHours: data.breakHours || "00.00",
            totalWorkingHours: data.totalWorkingHours || "0",
            differenceFrom8Hrs: data.differenceFrom8Hrs || "00:00",
          });
        } else {
          console.log("No such document!");
        }
      }
    };

    if (selectedUserId) {
      fetchEmployeeData();
    }
  }, [selectedUserId]); // Only runs when selectedUserId changes

  // Function to handle truncating text with the spread operator
  const truncateText = (text) => {
    if (text.length > 20) {
      return `${text.slice(0, 20)}...`;
    }
    return text;
  };

  return (
    <Container className="m-0 p-0" fluid>
      <Row xs={1} sm={2} md={3} lg={3} className="g-3">
        {/* First Card */}
        <Col>
          <Card style={card1}>
            <Row>
              <Col>
              <div style={{display:'flex'}}>
              <span className="Style1">
                  Employee Name:{" "}</span>
                  <span
                    className="margin-left-lg truncate-mobile"
                    style={{
                      marginLeft: "50px",
                      fontWeight: "300",
                      fontSize: "15px",
                      color: "#585858",
                      display: "inline-block",
                    }}
                  >
                    {truncateText(employeeData.Name)} {/* Truncate if needed */}
                  </span>
                

              </div>
                
                <br />
                <div style={{display:'flex'}}>
                <span className="Style1">
                  Employee ID:{" "} </span>
                  <span
                    className="margin-left-lg2 truncate-mobile"
                    style={{
                      marginLeft: "80px",
                      fontWeight: "300",
                      fontSize: "15px",
                      color: "#585858",
                      display: "inline-block",
                    }}
                  >
                    {truncateText(employeeData.EmployeeID)} {/* Truncate if needed */}
                  </span>
               </div>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Second Card */}
        <Col>
          <Card style={card1}>
            <Row>
              <Col>
                <span className="Style1">Employee Working Hours: </span>
                <span
                  className="margin-left-lg"
                  style={{
                    fontWeight: "300",
                    fontSize: "15px",
                    color: "#585858",
                    marginLeft: "40px",
                  }}
                >
                  {employeeData.workingHours}
                </span>
                <br />
                <br />
                <span className="Style1">Employee Break Hours: </span>
                <span
                  className="margin-left-lg3"
                  style={{
                    fontWeight: "300",
                    fontSize: "15px",
                    color: "#585858",
                    marginLeft: "60px",
                  }}
                >
                  {employeeData.breakHours}
                </span>
              </Col>
            </Row>
          </Card>
        </Col>

        {/* Third Card */}
        <Col>
          <Card style={card1}>
            <Row>
              <Col>
                <span className="Style1">Total Working Hours: </span>
                <span
                  className="margin-left-lg9"
                  style={{
                    fontWeight: "300",
                    fontSize: "15px",
                    color: "#585858",
                    marginLeft: "45px",
                  }}
                >
                  {employeeData.totalWorkingHours}
                </span>
                <br />
                <br />
                <span className="Style1">Difference from 8 Hrs: </span>
                <span
                  className="margin-left-lg2"
                  style={{
                    fontWeight: "300",
                    fontSize: "15px",
                    color: "#585858",
                    marginLeft: "35px",
                  }}
                >
                  {employeeData.differenceFrom8Hrs}
                </span>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default UserInternalData;
