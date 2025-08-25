
import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { app } from "../../firebase";
import { doc, getDoc, getFirestore, collection, getDocs } from "firebase/firestore";
import { Container, Row, Col, Card } from "react-bootstrap";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import * as XLSX from "xlsx";
import './UserData.css';
import UserInternalData from "./UserInternalData";  // Importing UserInternalData component

const db = getFirestore(app);

function UserData() {
  const cardStyle = {
  
    borderRadius: "12px",
    border: "none",
    overflow: "hidden",
    boxShadow: "rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    padding: "20px",
  };

  const [userData, setUserData] = useState({ Name: "", status: "" });
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showDateRange, setShowDateRange] = useState(false);
  const [selectedUser, setSelectedUser] = useState("");
  const [usersList, setUsersList] = useState([]); // This will hold the list of users
  const [userId, setUserId] = useState("");  // Added userId state

  const clockInOutData = {
    "2025-01-01": { clockIn: "09:00 AM", clockOut: "05:00 PM" },
    "2025-01-02": { clockIn: "08:30 AM", clockOut: "04:30 PM" },
    "2025-01-13": { clockIn: "09:00 AM", clockOut: "05:00 PM" },
    "2025-01-16": { clockIn: "09:00 AM", clockOut: "05:00 PM" },
    "2025-01-19": { clockIn: "08:30 AM", clockOut: "04:30 PM" },
  };

  useEffect(() => {
    const fetchUsersList = async () => {
      try {
        const usersRef = collection(db, "faculty"); // Assuming you have a 'users' collection
        const usersSnapshot = await getDocs(usersRef);
        const usersData = usersSnapshot.docs.map(doc => ({
          id: doc.id,
          name: doc.data().Name
        }));
        setUsersList(usersData);
      } catch (error) {
        console.error("Error fetching users list:", error);
      }
    };

    fetchUsersList();
  }, []);

  // Function to format the date as 'Month/Day/Year'
  const formatDate = (date) => {
    if (!date) return "";
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "long", // Full month name
      year: "numeric",
    }).format(date);
  };

  // Function to truncate employee names to 7 characters
  const truncateName = (name) => {
    if (name.length > 7) {
      return `${name.slice(0, 7)}...`;  // Truncate and add "..."
    }
    return name;  // Return as is if length is <= 7
  };

  const handleExport = () => {
    if (startDate && endDate) {
      const start = startDate.toISOString().split("T")[0];
      const end = endDate.toISOString().split("T")[0];

      const filteredData = Object.keys(clockInOutData)
        .filter((date) => date >= start && date <= end)
        .map((date) => ({
          Date: date,
          ClockIn: clockInOutData[date].clockIn,
          ClockOut: clockInOutData[date].clockOut,
          UserID: userId, // Include Firebase userId in the export
          UserName: truncateName(selectedUser), // Truncate the selected user's name
        }));

      if (filteredData.length > 0) {
        const ws = XLSX.utils.json_to_sheet(filteredData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Calendar");

        XLSX.writeFile(
          wb,
          `${selectedUser}_Sheet_${formatDate(startDate)}_to_${formatDate(endDate)}.xlsx`
        );
      } else {
        alert("No data found for the selected date range.");
      }

      setShowDateRange(false);
    } else {
      alert("Please select a valid date range!");
    }
  };

  return (
  <Container style={{marginTop:'8px'}} fluid className="p-0 ">
  <Card className="m-0 p-0" style={cardStyle}>
    <Row
      className="align-items-center"
      style={{
        
        minHeight: "75px",
        padding: "0 10px",  // Remove left-right padding here if needed
      }}
    >
      <Col xs={12} sm={4} md={3} className="d-flex align-items-center">
        <select
          className="myclass1"
          style={{ border: "none", width: "100%" }} // Ensure the select fills its column width
          onChange={(e) => {
            const selected = e.target.value;
            setSelectedUser(selected);
            const selectedUserData = usersList.find(user => user.name === selected);
            setUserId(selectedUserData?.id);  // Setting the selected user ID
          }}
        >
          <option>Select User</option>
          {usersList.map((user, index) => (
            <option key={index} value={user.name}>
              {truncateName(user.name)} {/* Truncate names that are longer than 7 chars */}
            </option>
          ))}
        </select>
      </Col>

      <Col xs={12} sm={5} md={5} className="d-flex justify-content-center mt-2">
        <div
          style={{
            height: "",
            display: "inline-flex",
            alignItems: "center",
            border: "1px solid #C0C0C0",
            borderRadius: "30px",
            padding: "10px",
            cursor: "pointer",
          }}
          onClick={() => setShowDateRange(true)}
        >
          <FontAwesomeIcon
            icon={faDownload}
            style={{ color: "#3354F4", marginRight: "10px" }}
          />
          <p className="myclass1" style={{ margin: "0" }}>
            Export {truncateName(selectedUser)} Sheet
          </p>
        </div>
      </Col>

      <Col xs={12} sm={3} md={4} className="text-end mt-2">
        <p className="m-0">
          <span className="status">Status</span>
          <span style={{ marginRight: '10px' }} className="status2">: Complete</span>
        </p>
      </Col>
    </Row>

    {showDateRange && (
      <>
        {/* Background Overlay */}
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.3)",  // Semi-transparent background
            zIndex: 9998, // Make sure it's below the popup
          }}
          onClick={() => setShowDateRange(false)}  // Clicking on the overlay will close the popup
        ></div>

        {/* Popup */}
        <div
          style={{
            position: "fixed",
            left: '50%', // Center the popup in the viewport
            top: "33%",
            transform: "translateX(-50%) translateY(-50%)",
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 10px",
            padding: "15px",
            zIndex: 9999, // Make sure it's on top of other elements
            width: "50%",
            maxWidth: "250px",  
          }} className="popup-container"
        >
          <h5
            style={{
              fontFamily: "Kumbh Sans", 
              fontSize: "var(--LabelLargeSize)", 
              fontWeight: "500", 
              lineHeight: "var(--LabelLargeLineHeight)", 
              letterSpacing: "var(--LabelLargeTracking)", 
              textAlign: "left", 
              textUnderlinePosition: "from-font", 
              textDecorationSkipInk: "none", 
              color: "var(--Schemes-On-Surface-Variant, #49454F)", 
            }}
            className=" mb-3"
          >
            Select Date Range
          </h5>
          <div style={{ display: "flex" }} className="mb-3">
            <DatePicker
              selected={startDate}
              onChange={(date) => setStartDate(date)}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              placeholderText="mm/dd/yyyy"
              className="form-control"
              dateFormat="MMMM/dd/yyyy"  // Custom date format
            />
          </div>
          <div className="mb-3">
            <DatePicker
              selected={endDate}
              onChange={(date) => setEndDate(date)}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              placeholderText="mm/dd/yyyy"
              className="form-control"
              dateFormat="MMMM/dd/yyyy"  // Custom date format
            />
          </div>
          <div style={{ textAlign: "right" }}>
            <span
              className="text-primary me-3"
              style={{ cursor: "pointer" }}
              onClick={() => {
                setShowDateRange(false);
                setStartDate(null);
                setEndDate(null);
              }}
            >
              Cancel
            </span>
            <span
              className="text-primary"
              style={{ cursor: "pointer" }}
              onClick={handleExport}
            >
              OK
            </span>
          </div>
        </div>
      </>
    )}
  </Card>

  {/* Pass the selected userId to UserInternalData */}
  <UserInternalData selectedUserId={userId} />
</Container>

  );
}

export default UserData;
  