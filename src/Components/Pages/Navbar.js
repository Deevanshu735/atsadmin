import React, { useEffect, useState } from "react";
import { Container, Image } from "react-bootstrap";
import { LuBellDot } from "react-icons/lu";
import { RiSettingsLine } from "react-icons/ri";
import iconimag from "../assest/images/logo.jpeg";
import vector from "../assest/images/Vector.png";
import { app } from "../../firebase"; // Firebase config
import { doc, getDoc, getFirestore } from "firebase/firestore";
import "../styles/main.css";
import arthtech from "../assest/images/Arthtech.png";
import setting from "../assest/images/setting-03.jpg";
import notification from "../assest/images/notification-03.jpg";

export default function Navbar({ onToggleOffcanvas, onToggle }) {
  const cardstyle = {
    borderRadius: "5px",
    border: "none",
    height: "60px",
    overflow: "hidden",
    boxShadow:
      "rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  // name handling
  const [showFullName, setShowFullName] = useState(false);
  const handleNameClick = () => {
    setShowFullName((prev) => !prev); // Toggle the state
  };

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [error, setError] = useState(null);

  const fetchUsername = async () => {
    try {
      const db = getFirestore(app);
      const docRef = doc(db, "faculty", "YHP5neJWtHJ2o5Ti5yhS");
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setName(data.Name);
        setDob(data.DOB);
      } else {
        console.log("No attendance data found for this user.");
      }
    } catch (error) {
      console.error("Error fetching attendance data: ", error);
      setError("Failed to fetch data");
    }
  };

  useEffect(() => {
    fetchUsername();
  }, []);

  return (
    <Container
      fixed="top"
      className="sticky-header cardstyle"
      style={{ ...cardstyle, zIndex: 1050 }}
      fluid
    >
      <span
        style={{
          height: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        className="d-none d-md-block d-lg-none fs-2 m-3"
      >
        <Image className=" iconimgs" src={arthtech} />
      </span>
      {/* Image that triggers the offcanvas */}
      <span
        style={{
          height: "50px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          float: "left",
        }}
        className="d-block d-lg-none fs-2 m-3"
      >
        <Image
          onClick={() => {
            onToggleOffcanvas();
            // onToggle();
          }}
          src={vector}
        />
      </span>

      {/* Text content - hidden on mobile */}
      <Container className="p-0 d-none d-md-block" fluid>
        <div className="scroll-container">
          <p style={{ margin: "0px", padding: "0px" }}>Happy Birthday</p>
          <p
            style={{ margin: "0px", padding: "0px" }}
            onClick={handleNameClick}
          >

            {name
              ? `${dob} ${showFullName
                ? name
                : name.length > 15
                  ? `${name.slice(0, 15)}...`
                  : name
              }`
              : "Loading..."}
          </p>
        </div>
      </Container>

      {/* Icons and image */}
      <span className="d-flex gap-3 me-lg-5 me-1 align-items-center">
        <div className="navimgstyle d-none d-md-block">
          <Image className="iconimgs" src={setting} />
        </div>
        <div className="navimgstyle d-none d-md-block">
          <Image className="iconimgs" src={notification} roundedCircle />
        </div>
        <div className="naviconstyle2">
          <Image className="iconimgs" src={iconimag} roundedCircle />
        </div>

        {error && <p className="error-message">{error}</p>}
      </span>
    </Container>
  );
}
