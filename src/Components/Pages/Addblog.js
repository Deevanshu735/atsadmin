// import React, { useState } from "react";
// import { Container, Row, Card, Form, Button, Col } from "react-bootstrap";
// import { firestore } from "../../firebase"; 
// import { collection, addDoc } from "firebase/firestore";
// import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
// import "../styles/OurBlogs.css";
// import picture from "./default-image.png"; 

// export default function AddBlog() {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [image, setImage] = useState(null);
//   const [imageUrl, setImageUrl] = useState(""); 
//   const [error, setError] = useState(""); 


//   const storage = getStorage();

//   const handleImageChange = async (e) => {
//     const selectedImage = e.target.files[0];

//     if (!selectedImage) return;

//     setImage(selectedImage); 

//     const formData = new FormData();
//     formData.append("file", selectedImage);


//     formData.append("upload_preset", "react_dummy");
//     formData.append("cloud_name", "djnps5fq4");

//     try {

//       const res = await fetch(
//         "https://api.cloudinary.com/v1_1/djnps5fq4/image/upload",
//         {
//           method: "POST",
//           body: formData,
//         }
//       );

//       const uploadImageUrl = await res.json();

//       if (uploadImageUrl.error) {
//         throw new Error(uploadImageUrl.error.message);
//       }

//       console.log(uploadImageUrl); 
//       console.log(uploadImageUrl.secure_url);
//       setImageUrl(uploadImageUrl.secure_url); 
//     } catch (err) {
//       console.error("Image upload failed:", err);
//       setError("Failed to upload image. Please try again.");
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!title || !content) {
//       setError("Please fill in both the title and content fields.");
//       return;
//     }

//     let uploadedImageUrl = imageUrl || picture; 

//     try {
//       // Add the blog data to Firestore
//       await addDoc(collection(firestore, "blogs"), {
//         title: title,
//         content: content,
//         timestamp: new Date(),
//         image: uploadedImageUrl || null, 
//       });


//       setTitle("");
//       setContent("");
//       setImage(null);
//       setImageUrl("");
//       setError(""); 
//     } catch (err) {
//       console.error("Error adding document: ", err);
//       setError("There was an error saving the blog. Please try again.");
//     }
//   };

//   return (
//     <Container className="mt-4" fluid>
//       <Row xs={12} sm={12} md={12} lg={12}>
//         <Card className="card5">
//           <Form onSubmit={handleSubmit}>

//             <Form.Group controlId="avatar" className="w-25 mb-3">
//               <div
//                 style={{
//                   position: "relative",
//                   display: "inline-block",
//                   cursor: "pointer",
//                 }}
//               >
//                 <Form.Control
//                   className="d-none"
//                   type="file"
//                   onChange={handleImageChange}
//                   id="fileInput"
//                 />
//                 <label htmlFor="fileInput" style={{ cursor: "pointer" }}>
//                   <div style={{ position: "relative" }}>
//                     <img
//                       src={image ? URL.createObjectURL(image) : picture}
//                       className="imgs"
//                       style={{
//                         width: "100px",
//                         height: "100px",
//                         objectFit: "cover",
//                       }}
//                       alt="Blog Image"
//                     />

//                     <div
//                       style={{
//                         position: "absolute",
//                         top: "50%",
//                         left: "50%",
//                         transform: "translate(-50%, -50%)",
//                         color: "#3354F4",
//                         fontWeight: "bold", 
//                         fontSize: "16px", 
//                       }}
//                     >
//                       Blog Image
//                     </div>
//                   </div>
//                 </label>
//               </div>
//             </Form.Group>


//             <Form.Group controlId="formTitle" className="mb-3">
//               <Form.Control
//                 className="custom-input"
//                 type="text"
//                 placeholder="Add Here Your Main Heading"
//                 required
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//               />
//             </Form.Group>


//             <Form.Group className="mb-3">
//               <Form.Control
//                 placeholder="Write Your Post Description"
//                 required
//                 value={content}
//                 onChange={(e) => setContent(e.target.value)}
//                 as="textarea"
//                 rows={8}
//               />
//             </Form.Group>


//             {error && <p className="text-danger">{error}</p>}


//             <Row>
//               <Col></Col>
//               <Col>
//                 <Button className="savebutton" variant="primary" type="submit">
//                   Save
//                 </Button>
//               </Col>
//               <Col></Col>
//             </Row>
//           </Form>
//         </Card>
//       </Row>
//     </Container>
//   );
// }
// import React, { useState } from "react";
// import { Container, Row, Card, Form, Button, Col } from "react-bootstrap";
// import { firestore } from "../../firebase";
// import { collection, addDoc } from "firebase/firestore";
// import { getStorage } from "firebase/storage";
// import "../styles/OurBlogs.css";
// import "../styles/OurBlogs2.css";
// import "../styles/OurBlogs3.css";
// import picture from "./default-image.png";
// import UnpublishBlogs from "./Unpublishblogs";

// export default function AddBlog() {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [image, setImage] = useState(null);
//   const [imageUrl, setImageUrl] = useState("");
//   const [error, setError] = useState("");
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const storage = getStorage();

//   const handleImageChange = async (e) => {
//     const selectedImage = e.target.files[0];

//     if (!selectedImage) return;

//     setImage(selectedImage);

//     const formData = new FormData();
//     formData.append("file", selectedImage);
//     formData.append("upload_preset", "react_dummy");
//     formData.append("cloud_name", "djnps5fq4");

//     try {
//       const res = await fetch(
//         "https://api.cloudinary.com/v1_1/djnps5fq4/image/upload",
//         {
//           method: "POST",
//           body: formData,
//         }
//       );

//       const uploadImageUrl = await res.json();

//       if (uploadImageUrl.error) {
//         throw new Error(uploadImageUrl.error.message);
//       }

//       setImageUrl(uploadImageUrl.secure_url);
//     } catch (err) {
//       console.error("Image upload failed:", err);
//       setError("Failed to upload image. Please try again.");
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!title || !content) {
//       setError("Please fill in both the title and content fields.");
//       return;
//     }

//     let uploadedImageUrl = imageUrl || picture;

//     try {
//       await addDoc(collection(firestore, "blogs"), {
//         title: title,
//         content: content,
//         timestamp: new Date(),
//         image: uploadedImageUrl || null,
//       });

//       setTitle("");
//       setContent("");
//       setImage(null);
//       setImageUrl("");
//       setError("");

//       setIsSubmitted(true);
//     } catch (err) {
//       console.error("Error adding document: ", err);
//       setError("There was an error saving the blog. Please try again.");
//     }
//   };

//   if (isSubmitted) {
//     return <UnpublishBlogs />;
//   }

//   return (
//     <Container className="mt-4" fluid>
//       <Row xs={12} sm={12} md={12} lg={12}>
//         <Card className="cccard5">
//           <Form onSubmit={handleSubmit}>
//             <Form.Group controlId="avatar" className="w-25 mb-3">
//               <div
//                 style={{
//                   position: "relative",
//                   display: "inline-block",
//                   cursor: "pointer",
//                 }}
//               >
//                 <Form.Control
//                   className="d-none"
//                   type="file"
//                   onChange={handleImageChange}
//                   id="fileInput"
//                 />
//                 <label htmlFor="fileInput" style={{ cursor: "pointer" }}>
//                   <div style={{ position: "relative" }}>
//                     <img
//                       src={image ? URL.createObjectURL(image) : picture}
//                       className="ccimgs"
//                       style={{
//                         width: "100px",
//                         height: "100px",
//                         objectFit: "cover",
//                       }}
//                       alt="Blog Image"
//                     />

//                     {!image && (
//                       <div
//                         style={{
//                           position: "absolute",
//                           top: "50%",
//                           left: "50%",
//                           transform: "translate(-50%, -50%)",
//                           color: "#3354F4",
//                           fontWeight: "bold",
//                           fontSize: "16px",
//                         }}
//                       >
//                         Blog Image
//                       </div>
//                     )}
//                   </div>
//                 </label>
//               </div>
//             </Form.Group>

//             <Form.Group controlId="formTitle" className="mb-3">
//               <Form.Control
//                 className="cccustom-input"
//                 type="text"
//                 placeholder="Add Here Your Main Heading"
//                 required
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Control
//                 placeholder="Write Your Post Description"
//                 required
//                 value={content}
//                 onChange={(e) => setContent(e.target.value)}
//                 as="textarea"
//                 rows={8}
//               />
//             </Form.Group>

//             {error && <p className="text-danger">{error}</p>}

//             <Row>
//               <Col></Col>
//               <Col>
//                 <Button className="ccsavebutton" variant="primary" type="submit">
//                   Save
//                 </Button>
//               </Col>
//               <Col></Col>
//             </Row>
//           </Form>
//         </Card>
//       </Row>
//     </Container>
//   );
// }
import React, { useState } from "react";
import { Container, Row, Card, Form, Button, Col } from "react-bootstrap";
import { firestore } from "../../firebase";
import { collection, addDoc, doc, deleteDoc } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import "../styles/OurBlogs.css";
import "../styles/OurBlogs2.css";
import "../styles/OurBlogs3.css";
import picture from "./default-image.png";
import UnpublishBlogs from "./Unpublishblogs";

export default function AddBlog() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const storage = getStorage();

  // Handle image upload
  const handleImageChange = async (e) => {
    const selectedImage = e.target.files[0];
    if (!selectedImage) return;

    setImage(selectedImage);
    const formData = new FormData();
    formData.append("file", selectedImage);
    formData.append("upload_preset", "react_dummy");
    formData.append("cloud_name", "djnps5fq4");

    try {
      const res = await fetch(
        "https://api.cloudinary.com/v1_1/djnps5fq4/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadImageUrl = await res.json();
      if (uploadImageUrl.error) {
        throw new Error(uploadImageUrl.error.message);
      }

      setImageUrl(uploadImageUrl.secure_url);
    } catch (err) {
      console.error("Image upload failed:", err);
      setError("Failed to upload image. Please try again.");
    }
  };

  // Handle blog submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      setError("Please fill in both the title and content fields.");
      return;
    }

    let uploadedImageUrl = imageUrl || picture;

    try {
      await addDoc(collection(firestore, "blogs"), {
        title: title,
        content: content,
        timestamp: new Date(),
        image: uploadedImageUrl || null,
      });

      setTitle("");
      setContent("");
      setImage(null);
      setImageUrl("");
      setError("");
      setIsSubmitted(true);
    } catch (err) {
      console.error("Error adding document: ", err);
      setError("There was an error saving the blog. Please try again.");
    }
  };

  // Render the UnpublishBlogs component once submitted
  if (isSubmitted) {
    return <UnpublishBlogs />;
  }

  return (
    <Container className="mt-4" fluid>
      <Row xs={12} sm={12} md={12} lg={12}>
        <Card className="cccard5">
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="avatar" className="w-25 mb-3">
              <div
                style={{
                  position: "relative",
                  display: "inline-block",
                  cursor: "pointer",
                }}
              >
                <Form.Control
                  className="d-none"
                  type="file"
                  onChange={handleImageChange}
                  id="fileInput"
                />
                <label htmlFor="fileInput" style={{ cursor: "pointer" }}>
                  <div className="d-block m-xs-auto" style={{ position: "relative" }}>
                    <img
                      src={image ? URL.createObjectURL(image) : picture}
                      className="ccimgs"
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "cover",
                      }}
                      alt="Blog Image"
                    />
                    {!image && (
                      <div
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          color: "#3354F4",
                          fontWeight: "bold",
                          fontSize: "16px",
                        }}
                      >
                        Blog Image
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </Form.Group>

            <Form.Group controlId="formTitle" className="mb-3">
              <Form.Control
                className="cccustom-input"
                type="text"
                placeholder="Add Here Your Main Heading"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                placeholder="Write Your Post Description"
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                as="textarea"
                rows={8}
              />
            </Form.Group>

            {error && <p className="text-danger">{error}</p>}

            <Row>
              <Col></Col>
              <Col>
                <Button className="ccsavebutton" variant="primary" type="submit">
                  Save
                </Button>
              </Col>
              <Col></Col>
            </Row>
          </Form>
        </Card>
      </Row>
    </Container>
  );
}

