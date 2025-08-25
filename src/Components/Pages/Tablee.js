import React, { useState, useEffect } from "react";
import { Container, Row, Table } from "react-bootstrap";
import "../styles/main.css";
import { app } from "../../firebase"; // Import the Firestore instance
import { collection, getDocs, getFirestore } from "firebase/firestore";
import { firestore } from "../../firebase";

export default function Tablee() {
  // Employee list
  const [employeeList, setEmployeeList] = useState([]);
  const [expandedIndex, setExpandedIndex] = useState(null); // Track expanded name
  const [error, setError] = useState(null);

  // Fetch data from Firebase Realtime Database on component mount
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const db = getFirestore(app);
    const docRef = collection(db, "faculty");
    try {
      const docSnap = await getDocs(docRef);
      const data = docSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setEmployeeList(data);
    } catch (error) {
      setError("Failed to load faculty data.");
      console.log(error);
    }
  };

  const handleNameClick = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index); // Toggle the full name visibility
  };

  return (
    <Container className="m-0 p-0 " fluid>
      <Row
        className="row2c"
        style={{
          overflow: "hidden",
          scrollbarWidth: "none",
          width: "100%",
          boxShadow:
            "rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
          margin: "20px 0px 20px 0px",
          height: "20.400rem",
          backgroundColor: "#FFFFFF",
          alignItems: "start",
          borderRadius: "10px",
        }}
      >
        <div
          style={{
            overflowX: "auto",
            maxWidth: "100%",
            margin: "0px",
            padding: "0px",
            scrollbarWidth: "none",
          }}
        >
          <Table
            className="tableinside"
            style={{
              tableLayout: "fixed",
              minWidth: "70vh",
              margin: "0px",
            }}
          >
            <thead
              style={{
                fontSize: "15px",
                fontWeight: "400px",
                color: "rgba(0, 0, 0, 0.75)",
              }}
            >
              <tr>
                <td colSpan={3}>
                  <p className="mainh">Employee List</p>
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    textAlign: "left",
                    color: "#000000A6",
                    paddingLeft: "10px",
                    width: "33%",
                    fontWeight: "501",
                  }}
                >
                  Name
                </td>
                <td
                  style={{
                    textAlign: "center",
                    color: "#000000A6",
                    padding: "12px 10px",
                    width: "33%",
                    fontWeight: "501",
                  }}
                >
                  Employee Id
                </td>
                <td
                  style={{
                    textAlign: "right",
                    color: "#000000A6",
                    paddingRight: "15px",
                    width: "34%",
                    fontWeight: "501",
                  }}
                >
                  Profile &nbsp; &nbsp;
                </td>
              </tr>
            </thead>
            <tbody
              style={{
                fontSize: "15px",
                fontWeight: "400px !important",
                color: "rgba(0, 0, 0, 0.75)",
                verticalAlign: "middle",
              }}
            >
              {employeeList.slice(0, 4).map((faculty, index) => (
                <tr key={index}>
                  <td
                    style={{
                      textAlign: "left",
                      color: "#000000A6",
                      padding: "12px 10px",
                    }}
                  >
                    <span
                      onClick={() => handleNameClick(index)} // Handle name click
                      style={{ cursor: "pointer" }}
                    >
                      {expandedIndex === index
                        ? faculty.Name.charAt(0).toUpperCase() + faculty.Name.slice(1)
                        : faculty.Name.length > 15
                          ? `${faculty.Name.charAt(0).toUpperCase()}${faculty.Name.slice(1, 15)}...`
                          : faculty.Name.charAt(0).toUpperCase() + faculty.Name.slice(1)}
                    </span>
                  </td>
                  <td
                    style={{
                      textAlign: "center",
                      color: "#000000A6",
                      padding: "12px 10px",
                    }}
                  >
                    {faculty.EmployeeID}
                  </td>
                  <td
                    style={{
                      textAlign: "right",
                      color: "#000000A6",
                      paddingRight: "15px",
                    }}
                  >
                    {faculty.Profile}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
        <Row
          style={{
            padding: "10px",
            background: "rgba(248, 248, 248, 1)",
            textAlign: "center",
          }}
          className="m-0"
        >
          <a
            className="m-0 p-0 "
            style={{
              color: "rgba(0, 110, 190, 1)",
              textDecoration: "underline",
              display: "block",
              fontWeight: "400px !important",
            }}
            href="#dcnc"
          >
            View All Employees
          </a>
        </Row>
      </Row>
    </Container>
  );
}
