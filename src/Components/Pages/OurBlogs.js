import React from "react";
import { Container } from "react-bootstrap";
import { Card } from "react-bootstrap";
import "../styles/OurBlogs.css";
import { useState } from "react";
import Unpublishblogs from "./Unpublishblogs";
import PublishBlogs from "./PublishBlogs";
import { Row, Col } from "react-bootstrap";

export default function OurBlogs() {
  const [show, setShow] = useState(false);

  return (
    <>
      <Container className="p-0" fluid>
        <Card style={{marginTop:'12px'}} className="card1">
          <p className="heading">Welcome Our Website Blogs</p>
          <span className="center-container">
            <div className="toggle-container">
              <button
                className={`toggle-btn ${!show ? "active" : ""}`}
                onClick={() => setShow(false)}
                style={{ fontWeight: "400", fontSize: "17px" }}
              >
                Unpublish Blogs
              </button>
              <button
                className={`toggle-btn ${show ? "active" : ""}`}
                onClick={() => setShow(true)}
                style={{ fontWeight: "400", fontSize: "15px" }}
              >
                Publish Blogs
              </button>
            </div>
          </span>
        </Card>
        <Row>
          <Col>
            {/* Blogs  */}
            <div>{show ? <PublishBlogs /> : <Unpublishblogs />}</div>
          </Col>
        </Row>
      </Container>
    </>
  );
}
