
// import { Container, Row, Card, Form } from "react-bootstrap";
// import { useState, useEffect, useRef } from "react";
// import bItemImage from "../assest/images/img5.jpg";
// import "../styles/OurBlogs.css";
// import "../styles/OurBlogs2.css";
// import "../styles/OurBlogs3.css";
// import { Button, Col } from "react-bootstrap";
// import JoditEditor from "jodit-react";
// import { app, firestore } from "../../firebase";
// import { doc, updateDoc } from "firebase/firestore";
// import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// export default function EditForm({ card, onClose }) {
//   const editor = useRef(null);
//   const [content, setContent] = useState("");
//   const [title, setTitle] = useState("");
//   const [avatar, setAvatar] = useState("");
//   const [imageUrl, setImageUrl] = useState(card.image || "");
//   const [error, setError] = useState("");
//   const storage = getStorage();
//   useEffect(() => {
//     if (card) {
//       setTitle(card.title);
//       setContent(card.content);
//       setImageUrl(card.image || "");
//     }
//   }, [card]);

//   const handleImageChange = async (e) => {
//     const selectedImage = e.target.files[0];
//     if (!selectedImage) return;
//     setAvatar(selectedImage);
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

//   const stripHtmlTags = (html) => {
//     const doc = new DOMParser().parseFromString(html, "text/html");
//     return doc.body.textContent || "";
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     if (!title || !content) {
//       setError("Please fill in both the title and content fields.");
//       return;
//     }

//     const plainTextContent = stripHtmlTags(content);
//     try {
//       const blogRef = doc(firestore, "blogs", card.id);
//       await updateDoc(blogRef, {
//         title: title,
//         content: plainTextContent,
//         image: imageUrl || card.image,
//         date: new Date().toISOString(),
//       });
//       alert("Blog updated successfully!");
//       onClose();
//     } catch (error) {
//       console.error("Error updating blog: ", error);
//       alert("Error updating the blog.");
//     }
//   };

//   return (
//     <Container className="mt-2" fluid>
//       <Row xs={12} sm={12} md={12} lg={12}>
//         <Card className="cccard5">
//           <Form.Group controlId="avatar" className="w-25 mb-3">
//             <div
//               style={{
//                 position: "relative",
//                 display: "inline-block",
//                 cursor: "pointer",
//               }}
//             >
//               <Form.Control
//                 className="d-none"
//                 type="file"
//                 name="avatar"
//                 accept="image/*"
//                 onChange={handleImageChange}
//                 id="fileInput"
//               />
//               <img
//                 src={imageUrl || bItemImage}
//                 alt="Blog Image"
//                 className="ccimgs"
//                 onClick={() => document.getElementById("fileInput").click()}
//               />
//             </div>
//           </Form.Group>

//           <Form.Group controlId="formName" className="mb-3">
//             <Form.Control
//               className="cccustom-input"
//               type="text"
//               value={title}
//               placeholder="Add here your Main heading"
//               onChange={(e) => setTitle(e.target.value)}
//               required
//               style={{
//                 fontWeight: "500",
//                 fontSize: "20px",
//                 fontFamily: "Kaumbh sans",
//               }}
//             />
//           </Form.Group>

//           <JoditEditor
//             style={{
//               fontWeight: "500",
//               fontSize: "14px",
//               fontFamily: "Kaumbh sans",
//             }}
//             ref={editor}
//             value={content}
//             config={{
//               autofocus: true,
//               minHeight: 180,
//               buttons: [
//                 "bold",
//                 "italic",
//                 "underline",
//                 "|",
//                 "left",
//                 "right",
//                 "center",
//                 "justify",
//                 "|",
//                 "font",
//                 "fontsize",
//                 "|",
//                 "brush",
//                 "ul",
//                 "ol",
//                 "\n",
//                 "outdent",
//                 "indent",
//                 "paragraph",
//                 "|",
//                 "link",
//                 "print",
//                 "table",
//                 "|",
//                 "symbols",
//                 "image",
//                 "video",
//                 "|",
//                 "source",
//                 "find",
                
              
//               ],
//               paste: {
//                 allow: true,
//                 cleanPaste: false,
//                 keepFormatting: true,
//                 onPaste: function (event) {
//                   const clipboardData =
//                     event.clipboardData || window.clipboardData;
//                   const pastedContent = clipboardData.getData("text/html");
//                   if (pastedContent) {
//                     return pastedContent;
//                   }
//                 },
//               },
//             }}
//             onChange={(newContent) => setContent(newContent)}  // Directly store the HTML content
//           />
//           {error && <p className="text-danger">{error}</p>}
//           <Row>
//             <Col></Col>
//             <Col>
//               <Button
//                 className="ccsavebutton"
//                 variant="primary"
//                 type="submit"
//                 onClick={handleUpdate}
//               >
//                 Update
//               </Button>
//             </Col>
//             <Col></Col>
//           </Row>
//         </Card>
//       </Row>
//     </Container>
//   );
// }

import { Container, Row, Card, Form } from "react-bootstrap";
import { useState, useEffect } from "react";
import bItemImage from "../assest/images/img5.jpg";
import "../styles/OurBlogs.css";
import "../styles/OurBlogs2.css";
import "../styles/OurBlogs3.css";
import { Button, Col } from "react-bootstrap";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { app, firestore } from "../../firebase";
import { doc, updateDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function EditForm({ card, onClose }) {
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState(card.image || "");
  const [error, setError] = useState("");

  const storage = getStorage();

  useEffect(() => {
    if (card) {
      setTitle(card.title);
      setContent(card.content);
      setImageUrl(card.image || "");
    }
  }, [card]);

  const handleImageChange = async (e) => {
    const selectedImage = e.target.files[0];
    if (!selectedImage) return;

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

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!title || !content) {
      setError("Please fill in both the title and content fields.");
      return;
    }
  
    // Sanitize HTML content to plain text
    const stripHtmlTags = (html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      return doc.body.textContent || ""; // Extract plain text
    };
  
    const plainTextContent = stripHtmlTags(content);
  
    try {
      const blogRef = doc(firestore, "blogs", card.id);
      await updateDoc(blogRef, {
        title: title,
        content: plainTextContent, // Store plain text in the database
        image: imageUrl || card.image,
        date: new Date().toISOString(),
      });
      alert("Blog updated successfully!");
      onClose();
    } catch (error) {
      console.error("Error updating blog: ", error);
      alert("Error updating the blog.");
    }
  };
  

  return (
    <Container className="mt-2" fluid>
      <Row xs={12} sm={12} md={12} lg={12}>
        <Card className="cccard5">
          {/* Blog Image */}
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
                name="avatar"
                accept="image/*"
                onChange={handleImageChange}
                id="fileInput"
              />
              <img
                src={imageUrl || bItemImage}
                alt="Blog Image"
                className="ccimgs"
                onClick={() => document.getElementById("fileInput").click()}
              />
            </div>
          </Form.Group>

          {/* Title Input */}
          <Form.Group controlId="formName" className="mb-3">
            <Form.Control
              className="cccustom-input"
              type="text"
              value={title}
              placeholder="Add your Main heading here"
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{
                fontWeight: "500",
                fontSize: "20px",
                fontFamily: "Kaumbh Sans",
              }}
            />
          </Form.Group>

          {/* React Quill Editor */}
          <ReactQuill
            theme="snow"
            value={content}
            onChange={setContent}
            placeholder="Write your content here..."
            modules={{
              toolbar: [
                ["bold", "italic", "underline", "strike"],
                [{ list: "ordered" }, { list: "bullet" }],
                [{ align: [] }],
                ["link", "image"],
                [{ size: ["small", false, "large", "huge"] }],
                ["clean"], // Remove formatting
              ],
            }}
            style={{
              fontWeight: "500",
              fontSize: "14px",
              fontFamily: "Kaumbh Sans",
              minHeight: "200px",
            }}
          />

          {error && <p className="text-danger mt-3">{error}</p>}

          {/* Update Button */}
          <Row className="mt-3">
            <Col></Col>
            <Col>
              <Button
                className="ccsavebutton"
                variant="primary"
                type="submit"
                onClick={handleUpdate}
                style={{marginTop:'38px'}}
              >
                Update
              </Button>
            </Col>
            <Col></Col>
          </Row>
        </Card>
      </Row>
    </Container>
  );
}
