
// // import React, { useState, useEffect } from "react";
// // import "../styles/OurBlogs.css";
// // import "../styles/OurBlogs2.css";
// // import "../styles/OurBlogs3.css";
// // import { Container, Card, Row, Col, Image } from "react-bootstrap";
// // import Fab from "@mui/material/Fab";
// // import AddIcon from "@mui/icons-material/Add";
// // import { app, firestore } from "../../firebase";
// // import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
// // import Addblog from "./Addblog";
// // import EditForm from "./EditFrom";
// // import im from "../assest/images/table1.png";

// // export default function UnpublishBlogs() {
// //   const [cardData, setCardData] = useState([]);
// //   const [showAddBlog, setShowAddBlog] = useState(false);
// //   const [showEditForm, setShowEditForm] = useState(false);
// //   const [editingCard, setEditingCard] = useState(null);
// //   const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false); // Add state for delete confirmation modal
// //   const [cardToDelete, setCardToDelete] = useState(null); // To track which card is being deleted

// //   const fetchBlogs = async () => {
// //     try {
// //       const querySnapshot = await getDocs(collection(firestore, "blogs"));
// //       const blogs = [];
// //       querySnapshot.forEach((doc) => {
// //         blogs.push({ ...doc.data(), id: doc.id });
// //       });
// //       setCardData(blogs);
// //     } catch (error) {
// //       console.error("Error fetching blogs: ", error);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchBlogs();
// //   }, []);

// //   const handleEditClick = (card) => {
// //     setEditingCard(card);
// //     setShowEditForm(true);
// //   };

// //   const handleFabClick = () => {
// //     setShowAddBlog(true);
// //     setShowEditForm(false);
// //   };

// //   const handleCloseEditForm = () => {
// //     setShowEditForm(false);
// //     fetchBlogs();
// //   };

// //   const handleDeleteClick = (card) => {
// //     setCardToDelete(card);
// //     setShowDeleteConfirmation(true);
// //   };

// //   const confirmDelete = async () => {
// //     if (cardToDelete) {
// //       try {
// //         await deleteDoc(doc(firestore, "blogs", cardToDelete.id));

// //         fetchBlogs();
// //         setShowDeleteConfirmation(false);
// //       } catch (error) {
// //         console.error("Error deleting blog: ", error);
// //       }
// //     }
// //   };

// //   const cancelDelete = () => {
// //     setShowDeleteConfirmation(false);
// //   };

// //   return (
// //     <>
// //       {showAddBlog ? (
// //         <Addblog onClose={() => setShowAddBlog(false)} />
// //       ) : showEditForm ? (
// //         <EditForm card={editingCard} onClose={handleCloseEditForm} />
// //       ) : (
// //         <Container fluid>
// //           <Row xs={12} sm={12} md={12} lg={12}>
// //             <Card className="cccard3">
// //               <Row xs={12} lg={12} md={12} sm={12}>
// //                 <Col xs={12} lg={11} md={11} sm={12}>
// //                   {cardData.length === 0 ? (
// //                     <div className="not-found-message">
// //                       <p>No blogs found</p>
// //                     </div>
// //                   ) : (
// //                     cardData.map((card, index) => (
// //                       <Row xs={12} lg={12} md={12} sm={12} key={index}>
// //                         <Card className="cccard4">
// //                           <Row xs={12} lg={12} md={12} sm={12}>
// //                             <Col  xs={11} lg={2} md={2} sm={11}>
// //                               <Image style={{width:'100%',height:'100%'}}
// //                                 className="ccimgstyle"
// //                                 src={card.image || im || "Not Uploaded"}
// //                               />
// //                             </Col>
// //                             <Col xs={12} lg={10} md={10} sm={12}>
// //                               <Row xs={12} lg={12} md={12} sm={12}>
// //                                 <Col xs={12} lg={8} md={8} sm={12}>
// //                                   <p
// //                                     className="ccfont1"
// //                                     style={{
// //                                       fontFamily: "Kaumbh sans",
// //                                     }}
// //                                   >
// //                                     {card.title}
// //                                   </p>
// //                                 </Col>
// //                                 <Col xs={12} lg={4} md={4} sm={12}>
// //                                   <button className="ccbutton3">Publish</button>
// //                                   <button
// //                                     className="ccbutton4"
// //                                     onClick={() => handleEditClick(card)}
// //                                   >
// //                                     Edit
// //                                   </button>
// //                                   <button
// //                                     className="ccbutton4"
// //                                     style={{

// //                                       color: "#EF333F",
// //                                     }}
// //                                     onClick={() => handleDeleteClick(card)}
// //                                   >
// //                                     Delete
// //                                   </button>
// //                                 </Col>
// //                               </Row>
// //                               <Row xs={12} lg={12} md={12} sm={12}>
// //                                 <Col xs={12} lg={10} md={10} sm={12}>
// //                                   <p className="ccfont2 truncate-content">
// //                                     {card.content}
// //                                   </p>
// //                                   <p
// //                                     className="ccfont2"
// //                                     style={{ fontFamily: "Kaumbh sans" }}
// //                                   >
// //                                     {card.date}
// //                                   </p>
// //                                 </Col>
// //                               </Row>
// //                             </Col>
// //                           </Row>
// //                         </Card>
// //                       </Row>
// //                     ))
// //                   )}
// //                 </Col>
// //                 <Fab onClick={handleFabClick} className="fab">
// //                   <AddIcon className="addicon" />
// //                 </Fab>
// //               </Row>
// //             </Card>
// //           </Row>
// //         </Container>
// //       )}

// //       {showDeleteConfirmation && (
// //         <div className="delete-confirmation-overlay">
// //           <div
// //             className="delete-confirmation-box"
// //             style={{ width: "376px", height: "172px" }}
// //           >
// //             <p className="delete-blog">
// //               Delete Blog
// //             </p>
// //             <p
// //               className="confirmation-message"
// //             >
// //               Are you sure you want to Delete this Blog ?
// //             </p>
// //             <div
// //               className="confirmation-buttons"
// //             >
// //               <button
// //                 className="confirmation-button no"
// //                 onClick={cancelDelete}
// //               >
// //                 No
// //               </button>
// //               <button
// //                 className="confirmation-button yes"
// //                 onClick={confirmDelete}
// //               >
// //                 Yes
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </>
// //   );
// // }
// import React, { useState, useEffect } from "react";
// // import "../styles/OurBlogs.css";
// // import "../styles/OurBlogs2.css";
// // import "../styles/OurBlogs3.css";
// import { Container, Card, Row, Col, Image } from "react-bootstrap";
// import Fab from "@mui/material/Fab";
// import AddIcon from "@mui/icons-material/Add";
// import { app, firestore } from "../../firebase";
// import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
// import Addblog from "./Addblog";
// import EditForm from "./EditFrom";
// import im from "../assest/images/table1.png";

// export default function UnpublishBlogs() {
//   const [cardData, setCardData] = useState([]);
//   const [showAddBlog, setShowAddBlog] = useState(false);
//   const [showEditForm, setShowEditForm] = useState(false);
//   const [editingCard, setEditingCard] = useState(null);
//   const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false); // Add state for delete confirmation modal
//   const [cardToDelete, setCardToDelete] = useState(null); // To track which card is being deleted

//   const fetchBlogs = async () => {
//     try {
//       const querySnapshot = await getDocs(collection(firestore, "blogs"));
//       const blogs = [];
//       querySnapshot.forEach((doc) => {
//         blogs.push({ ...doc.data(), id: doc.id });
//       });
//       setCardData(blogs);
//     } catch (error) {
//       console.error("Error fetching blogs: ", error);
//     }
//   };

//   useEffect(() => {
//     fetchBlogs();
//   }, []);

//   const handleEditClick = (card) => {
//     setEditingCard(card);
//     setShowEditForm(true);
//   };

//   const handleFabClick = () => {
//     setShowAddBlog(true);
//     setShowEditForm(false);
//   };

//   const handleCloseEditForm = () => {
//     setShowEditForm(false);
//     fetchBlogs();
//   };

//   const handleDeleteClick = (card) => {
//     setCardToDelete(card);
//     setShowDeleteConfirmation(true);
//   };

//   const confirmDelete = async () => {
//     if (cardToDelete) {
//       try {
//         await deleteDoc(doc(firestore, "blogs", cardToDelete.id));
//         fetchBlogs();
//         setShowDeleteConfirmation(false);
//       } catch (error) {
//         console.error("Error deleting blog: ", error);
//       }
//     }
//   };

//   const cancelDelete = () => {
//     setShowDeleteConfirmation(false);
//   };

//   return (
//     <>
//       {showAddBlog ? (
//         <Addblog onClose={() => setShowAddBlog(false)} />
//       ) : showEditForm ? (
//         <EditForm card={editingCard} onClose={handleCloseEditForm} />
//       ) : (
//         <Container fluid>
//           <Row xs={12} sm={12} md={12} lg={12}>
//             <Card className="cccard3">
//               <Row xs={12} lg={12} md={12} sm={12}>
//                 <Col xs={12} lg={11} md={11} sm={12}>
//                   {cardData.length === 0 ? (
//                     <div className="not-found-message">
//                       <p>No blogs found</p>
//                     </div>
//                   ) : (
//                     cardData.map((card, index) => (
//                       <Row xs={12} lg={12} md={12} sm={12} key={index}>
//                         <Card className="cccard4">
//                           <Row xs={12} lg={12} md={12} sm={12}>
//                             <Col xs={12} lg={2} md={2} sm={12}>
//                               <Image
//                                 style={{ width: '100%', height: 'auto' }}
//                                 className="ccimgstyle"
//                                 src={card.image || im || "Not Uploaded"}
//                               />
//                             </Col>
//                             <Col xs={12} lg={10} md={10} sm={12}>
//                               <Row xs={12} lg={12} md={12} sm={12}>
//                                 <Col xs={12} lg={8} md={8} sm={12}>
//                                   <p
//                                     className="ccfont1"
//                                     style={{
//                                       fontFamily: "Kaumbh sans",
//                                     }}
//                                   >
//                                     {card.title}
//                                   </p>
//                                 </Col>
//                                 <Col xs={12} lg={4} md={4} sm={12}>
//                                   <button className="ccbutton3">Publish</button>
//                                   <button
//                                     className="ccbutton4"
//                                     onClick={() => handleEditClick(card)}
//                                   >
//                                     Edit
//                                   </button>
//                                   <button
//                                     className="ccbutton4"
//                                     style={{
//                                       color: "#EF333F",
//                                     }}
//                                     onClick={() => handleDeleteClick(card)}
//                                   >
//                                     Delete
//                                   </button>
//                                 </Col>
//                               </Row>
//                               <Row xs={12} lg={12} md={12} sm={12}>
//                                 <Col xs={12} lg={10} md={10} sm={12}>
//                                   <p className="ccfont2 truncate-content">
//                                     {card.content}
//                                   </p>
//                                   <p
//                                     className="ccfont2"
//                                     style={{ fontFamily: "Kaumbh sans" }}
//                                   >
//                                     {card.date}
//                                   </p>
//                                 </Col>
//                               </Row>
//                             </Col>
//                           </Row>
//                         </Card>
//                       </Row>
//                     ))
//                   )}
//                 </Col>
//                 <Fab onClick={handleFabClick} className="fab">
//                   <AddIcon className="addicon" />
//                 </Fab>
//               </Row>
//             </Card>
//           </Row>
//         </Container>
//       )}

//       {showDeleteConfirmation && (
//         <div className="delete-confirmation-overlay">
//           <div
//             className="delete-confirmation-box"
//             style={{ width: "100%", maxWidth: "376px", height: "172px" }}
//           >
//             <p className="delete-blog">Delete Blog</p>
//             <p className="confirmation-message">
//               Are you sure you want to Delete this Blog?
//             </p>
//             <div className="confirmation-buttons">
//               <button className="confirmation-button no" onClick={cancelDelete}>
//                 No
//               </button>
//               <button className="confirmation-button yes" onClick={confirmDelete}>
//                 Yes
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }
import React, { useState, useEffect } from "react";
import "../styles/OurBlogs.css";
import "../styles/OurBlogs2.css";
import "../styles/OurBlogs3.css";
import { Container, Card, Row, Col, Image } from "react-bootstrap";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import { app, firestore } from "../../firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import Addblog from "./Addblog";
import EditForm from "./EditFrom";
import im from "../assest/images/table1.png";

export default function UnpublishBlogs() {
  const [cardData, setCardData] = useState([]);
  const [showAddBlog, setShowAddBlog] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [editingCard, setEditingCard] = useState(null);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [cardToDelete, setCardToDelete] = useState(null);

  const fetchBlogs = async () => {
    try {
      const querySnapshot = await getDocs(collection(firestore, "blogs"));
      const blogs = [];
      querySnapshot.forEach((doc) => {
        blogs.push({ ...doc.data(), id: doc.id });
      });
      setCardData(blogs);
    } catch (error) {
      console.error("Error fetching blogs: ", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleEditClick = (card) => {
    setEditingCard(card);
    setShowEditForm(true);
  };

  const handleFabClick = () => {
    setShowAddBlog(true);
    setShowEditForm(false);
  };

  const handleCloseEditForm = () => {
    setShowEditForm(false);
    fetchBlogs();
  };

  const handleDeleteClick = (card) => {
    setCardToDelete(card);
    setShowDeleteConfirmation(true);
  };

  const confirmDelete = async () => {
    if (cardToDelete) {
      try {
        await deleteDoc(doc(firestore, "blogs", cardToDelete.id));
        fetchBlogs();
        setShowDeleteConfirmation(false);
      } catch (error) {
        console.error("Error deleting blog: ", error);
      }
    }
  };

  const cancelDelete = () => {
    setShowDeleteConfirmation(false);
  };

  return (
    <>
      {showAddBlog ? (
        <Addblog onClose={() => setShowAddBlog(false)} />
      ) : showEditForm ? (
        <EditForm card={editingCard} onClose={handleCloseEditForm} />
      ) : (
        <Container fluid>
          <Row xs={12} sm={12} md={12} lg={12}>
            <Card className="cccard3">
              <Row xs={12} lg={12} md={12} sm={12}>
                <Col xs={12} lg={11} md={11} sm={12}>
                  {cardData.length === 0 ? (
                    <div className="not-found-message">
                      <p>No blogs found</p>
                    </div>
                  ) : (
                    cardData.map((card, index) => (
                      <Row xs={12} lg={12} md={12} sm={12} key={index}>
                        <Card className="cccard4">
                          <Row xs={12} lg={12} md={12} sm={12}>
                            <Col xs={12} lg={2} md={3} sm={12} className="mb-3">
                              <Image
                                style={{ width: "155px", height: "155px",marginTop:'29px'}}
                                className="ccimgstyle"
                                src={card.image || im || "Not Uploaded"}
                              />
                            </Col>
                            <Col xs={12} lg={10} md={9} sm={12}>
                              <Row xs={12} lg={12} md={12} sm={12}>
                                <Col  xs={12} lg={8} md={8} sm={12}>
                                  <p
                                    className="ccfont1 v1-1"
                                    style={{
                                      marginTop:'20px',
                                      fontFamily: "Kaumbh sans",
                                    }}
                                  >
                                    {card.title}
                                  </p>
                                </Col>
                                <Col xs={12} lg={4} md={4} sm={12}>
                                  <button style={{border:'none',backgroundColor:'#3354F4',color:'white',borderRadius:'6px',padding:
                                    '5px 10px ',fontFamily: "Kumbh Sans",
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "14.88px",
  textAlign: "left",
  textUnderlinePosition: "from-font",
  textDecorationSkipInk: "none",
  color: "#FFFFFF",}}>Publish</button>
                                  <button  style={{border:'none',border:'1px solid #3354F4',color:'white',borderRadius:'6px',backgroundColor:'#ffffff',padding:
                                    '5px 10px ',fontFamily: "Kumbh Sans",fontFamily: "Kumbh Sans",
  fontSize: "12px",
  fontWeight: 400,
  lineHeight: "14.88px",
  textAlign: "left",
  textUnderlinePosition: "from-font",
  textDecorationSkipInk: "none",
  color: "#3354F4",marginLeft:'10px'}}
                                    className="ccbutton4"
                                    onClick={() => handleEditClick(card)}
                                  >
                                    Edit
                                  </button>
                                  <button
                                    className="ccbutton4"
                                    style={{border:'none',border:'1px solid red',color:'white',borderRadius:'6px',backgroundColor:'#ffffff',padding:
                                      '5px 10px ',fontFamily: "Kumbh Sans",fontFamily: "Kumbh Sans",
    fontSize: "12px",
    fontWeight: 400,
    lineHeight: "14.88px",
    textAlign: "left",
    textUnderlinePosition: "from-font",
    textDecorationSkipInk: "none",
    color: "red",marginLeft:'10px',marginTop:'20px'}}
                                    onClick={() => handleDeleteClick(card)}
                                  >
                                    Delete
                                  </button>
                                </Col>
                              </Row>
                              <Row xs={12} lg={12} md={12} sm={12}>
                                <Col className="v1-1" xs={12} lg={10} md={10} sm={12}>
                                  <p className="ccfont2 truncate-content">
                                    {card.content}
                                  </p>
                                  <p
                                    className="ccfont2"
                                    style={{ fontFamily: "Kaumbh sans" }}
                                  >
                                    {card.date}
                                  </p>
                                </Col>
                              </Row>
                            </Col>
                          </Row>
                        </Card>
                      </Row>
                    ))
                  )}
                </Col>
                <Fab onClick={handleFabClick} className="fab">
                  <AddIcon className="addicon" />
                </Fab>
              </Row>
            </Card>
          </Row>
        </Container>
      )}

      {showDeleteConfirmation && (
        <div className="delete-confirmation-overlay">
          <div
            className="delete-confirmation-box"
            style={{ width: "100%", maxWidth: "376px", height: "172px" }}
          >
            <p className="delete-blog">Delete Blog</p>
            <p className="confirmation-message">
              Are you sure you want to delete this blog?
            </p>
            <div className="confirmation-buttons">
              <button
                className="confirmation-button no"
                onClick={cancelDelete}
              >
                No
              </button>
              <button
                className="confirmation-button yes"
                onClick={confirmDelete}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
