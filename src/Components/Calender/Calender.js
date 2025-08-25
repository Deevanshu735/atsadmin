

import { GoArrowLeft } from "react-icons/go";
import { GoArrowRight } from "react-icons/go";
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Dropdown, DropdownButton } from "react-bootstrap";
import './Calender.css';
import { firestore } from '../../firebase';
import { collection, getDocs } from 'firebase/firestore';

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const clockInOutData = {
  "2025-01-01": { clockIn: "09:00 AM", clockOut: "05:00 PM" },
  "2025-01-02": { clockIn: "08:30 AM", clockOut: "04:30 PM" },
  "2025-01-13": { clockIn: "09:00 AM", clockOut: "05:00 PM" },
  "2025-01-16": { clockIn: "09:00 AM", clockOut: "05:00 PM" },
  "2025-01-19": { clockIn: "08:30 AM", clockOut: "04:30 PM" },
};

function Calender() {
  const calender1style = {
    borderRadius: "5px",
    border: "none",
    height: "60px",
    overflow: "hidden",
    boxShadow: "0px 2px 4px 1px rgba(0, 0, 0, 0.2)",
    fontSize: "1rem",
  };

  const [holidays, setHolidays] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [daysInMonth, setDaysInMonth] = useState([]);
  const [startDay, setStartDay] = useState(0);
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        const holidayCollection = collection(firestore, "holidays");
        const holidaySnapshot = await getDocs(holidayCollection);
        const holidayList = holidaySnapshot.docs.map(doc => doc.data());
        const holidayDates = holidayList.map((holiday) => new Date(holiday.date));
        setHolidays(holidayDates);
      } catch (error) {
        console.error("Error fetching holidays: ", error);
      }
    };
    fetchHolidays();
  }, []);

  useEffect(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    setDaysInMonth(days);
    setStartDay(new Date(year, month, 1).getDay());
  }, [currentDate]);

  const preMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      today.getDate() === day.getDate() &&
      today.getMonth() === day.getMonth() &&
      today.getFullYear() === day.getFullYear()
    );
  };

  const isHoliday = (day) => {
    return holidays.some(
      (holiday) =>
        holiday.getDate() === day.getDate() &&
        holiday.getMonth() === day.getMonth() &&
        holiday.getFullYear() === day.getFullYear()
    );
  };

  const today = new Date();
  const formattedDate = today.toLocaleString('default', { year: 'numeric', month: 'long', day: 'numeric' });

  const isMobile = window.innerWidth < 576;  // Check if the screen width is small

  return (
    <Container className="calender my-2 p-0" fluid>
      <Card style={calender1style}>
        <Row
          className="header"
          style={{
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            overflow: "hidden",
          }}
        >
          <Col xs={4} sm={4} md={4} lg={3} style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "10px", marginBottom: '31px' }}>
            <p>
              <GoArrowLeft onClick={preMonth} style={{ fontSize: "30px", color: "#006EBE", cursor: "pointer", border: "1px solid #006EBE", borderRadius: "7px", marginLeft: "10px" }} />
            </p>
            <p>
              <GoArrowRight onClick={nextMonth} style={{ fontSize: "30px", color: "white", cursor: "pointer", border: "1px solid #006EBE", borderRadius: "7px", backgroundColor: "#006EBE", marginLeft: "10px" }} />
            </p>
          </Col>
          <Col xs={4} sm={4} md={5} lg={4} style={{ textAlign: "center", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: '50px' }}>
            <span style={{ fontWeight: "400", fontSize: "22px", lineHeight: "27.29px" }}>
              {currentDate.toLocaleString("default", { month: "long" }).charAt(0).toUpperCase() + currentDate.toLocaleString("default", { month: "long" }).slice(1)} {currentDate.getFullYear()}
            </span>
          </Col>
          <Col xs={3} sm={3} md={2} lg={3} style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", marginBottom: '50px' }}>
            <button
              onClick={goToToday}
              style={{
                marginRight: "10px", fontWeight: "400",
                width: "80px", height: "37px",
                borderRadius: "10px",
                backgroundColor: "#006EBE", border: "none",
                color: "white",
              }}
            >
              Today
            </button>
          </Col>

          <Col xs={2} sm={2} md={1} lg={2} style={{
            fontFamily: "Kumbh Sans", fontSize: "16px", fontWeight: "400", display: "flex", justifyContent: "flex-start", alignItems: "center", color: "#000000", fontWeight: "400", paddingBottom: '55px'
          }}>
            {formattedDate}
          </Col>
        </Row>
      </Card>

      <Card style={{ marginTop: "10px", borderRadius: "5px", border: "none", height: "60px", overflow: "hidden", boxShadow: "0px 2px 4px 1px rgba(0, 0, 0, 0.2)", fontSize: "1rem" }}>
        <Row className="days-name" style={{ marginTop: "20px", position: "relative" }}>
          {dayNames.map((day, index) => (
            <Col
            key={day}
            className="day-name text-center"
            style={{
              fontFamily: "'Kumbh Sans', sans-serif",
              marginLeft:'10px',  marginRight:'10px',
              fontSize: "18px",
              fontWeight: 400,
              lineHeight: "22.32px",
              textAlign: "center",
              textUnderlinePosition: "from-font",
              textDecorationSkipInk: "none",
              color: "#000000",
              width: "95.08px",
              height: "22px",
              gap: "0px",
              opacity: 0.8,
              color: today.getDay() === index ? "#006EBE" : "black",
              paddingBottom: "15px",
              fontFamily: "'Kumbh Sans', sans-serif",
              position: "relative",
              height: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "50%", // Reduced width for the bottom line
                height: "3px",
                backgroundColor: today.getDay() === index ? "#006EBE" : "transparent",
                position: "absolute",
                bottom: "0",
                left: "50%", // Center align
                transform: "translateX(-50%)",
              }}
            ></div>
            {day}
          </Col>
          
          ))}
        </Row>
      </Card>

      <Row className="days mt-3" style={{ gap: "0", flexWrap: "wrap", padding: "0", width: "100%",marginLeft:'1px'}}>
  {Array.from({ length: Math.ceil((daysInMonth.length + startDay) / 7) }).map((_, rowIndex) => (
    <div key={rowIndex} style={{ display: "flex", justifyContent: "flex-start", width: "100%", margin: "0", padding: "0" }}>
      {Array.from({ length: 7 }).map((_, colIndex) => {
        const dayIndex = rowIndex * 7 + colIndex - startDay;
        if (dayIndex < 0 || dayIndex >= daysInMonth.length) {
          return (
            <div
              key={`empty-${colIndex}`}
              style={{
                height: "calc(100vh / 7)", // Full screen height divided by 7 rows
                width: "calc(100% / 7)", // Full width divided by 7 columns
                backgroundColor: "#fff",
                borderRadius: "9px",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                marginLeft: "5px",  // 5px left margin
                marginBottom: "5px", // 5px bottom margin
                padding: "0", // No padding
              }}
            ></div>
          );
        }

        const day = daysInMonth[dayIndex];
        const isSunday = day && day.getDay() === 0;

        return day ? (
          <div
            key={colIndex}
            className={`text-center ${selectedDay && selectedDay.getDate() === day.getDate() ? "selected" : ""}`}
            style={{
              height: "calc(100vh / 7)", // Ensure height fills the screen evenly
              width: "calc(100% / 7)", // Ensure width fills the screen evenly
              backgroundColor: isToday(day) ? "#9BD0F6" : "#fff",
              color: isToday(day) ? "#fff" : "#000",
              justifyContent: "center",
              alignItems: "center",
              cursor: "pointer",
              borderRadius: "9px",
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              position: "relative",
              textAlign: "center",
              minHeight: "100px",
              marginLeft: "5px", // 5px left margin
              marginBottom: "5px", // 5px bottom margin
              padding: "0", // No padding
            }}
            onClick={() => setSelectedDay(day)}
          >
            <div>
              <div>{day.getDate()}</div>
              {isSunday && (
                <div
                  style={{
                    fontFamily: "Kumbh Sans", position: "absolute", bottom: "5px",
                    backgroundColor: "red", color: "white", fontSize: "10px", borderRadius: "3px",
                    width: "100%", textAlign: "center"
                  }}
                >
                  {window.innerWidth < 576 ? "Sun" : "Sunday"}
                </div>
              )}
              {day && day.getDay() === 6 && (
                <div
                  style={{
                    fontFamily: "Kumbh Sans", position: "absolute", bottom: "5px",
                    backgroundColor: "red", color: "white", fontSize: "10px", borderRadius: "3px",
                    width: "100%", textAlign: "center"
                  }}
                >
                  {window.innerWidth < 576 ? "Sat" : "Saturday"}
                </div>
              )}

              {/* Display Holiday */}
              {isHoliday(day) && (
                <div style={{
                  marginLeft: '10px', marginRight: '10px', fontFamily: "Kumbh Sans", position: "absolute",
                  bottom: "5px", alignItems: "center", backgroundColor: "#006EBE", color: "white",
                  fontSize: "10px", borderRadius: "3px", width: "90%", textAlign: "center"
                }}>
                  {window.innerWidth < 576 ? "Hol" : "Holiday"}
                </div>
              )}

              {/* Display Clock-In/Out Data */}
              {clockInOutData[day.toISOString().split("T")[0]] && !isMobile && (
                <div style={{ paddingBottom: '20px' }}>
                  <div
                    style={{
                      marginLeft: '10px',
                      marginRight: '10px',
                      fontFamily: "Kumbh Sans",
                      alignItems: "center",
                      backgroundColor: "#F39C12",
                      color: "white",
                      fontSize: "10px",
                      borderRadius: "3px",
                      width: "90%",
                      textAlign: "center",
                      alignContent: 'center',
                      marginBottom: "10px",
                    }}
                  >
                    Present Full Day
                  </div>
                  <div
                    style={{
                      marginLeft: '10px',
                      marginRight: '10px',
                      fontFamily: "Kumbh Sans",
                      alignItems: "center",
                      backgroundColor: "#A2A4BC",
                      color: "white",
                      fontSize: "10px",
                      borderRadius: "3px",
                      width: "90%",
                      textAlign: "center",
                      alignContent: 'center',
                      marginBottom: "10px",
                    }}
                  >
                    Clock In: {clockInOutData[day.toISOString().split("T")[0]].clockIn}
                  </div>
                  <div
                    style={{
                      fontFamily: "Kumbh Sans", marginLeft: '10px', marginRight: '10px', fontFamily: "Kumbh Sans",
                      alignItems: "center", backgroundColor: "#FF6D2B", color: "white", fontSize: "10px",
                      borderRadius: "3px", width: "90%", textAlign: "center", alignContent: 'center',
                    }}
                  >
                    Clock Out: {clockInOutData[day.toISOString().split("T")[0]].clockOut}
                  </div>
                </div>
              )}

              {/* Dropdown for mobile */}
              {isMobile && clockInOutData[day.toISOString().split("T")[0]] && (
                <DropdownButton
                  id="dropdown-item-button"
                  title=""
                  variant="link"
                  style={{ position: "absolute", bottom: "10px", width: "90%" }}
                >
                  <Dropdown.Item eventKey="1">Present Full Day</Dropdown.Item>
                  <Dropdown.Item eventKey="2">
                    Clock In: {clockInOutData[day.toISOString().split("T")[0]].clockIn}
                  </Dropdown.Item>
                  <Dropdown.Item eventKey="3">
                    Clock Out: {clockInOutData[day.toISOString().split("T")[0]].clockOut}
                  </Dropdown.Item>
                </DropdownButton>
              )}
            </div>
          </div>
        ) : null;
      })}
    </div>
  ))}
</Row>


    </Container>
  );
}

export default Calender;
