// import React, { useState, useEffect } from 'react';
// import { firestore } from '../../firebase';
// import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
// import { Container, Card, Row, Col, Image } from 'react-bootstrap';
// import im from '../assest/images/table1.png';
// import "../styles/OurBlogs.css";

// export default function BlogPage() {
//   const [blogs, setBlogs] = useState([]);

//   useEffect(() => {
//     const fetchBlogs = async () => {
//       try {
//         const querySnapshot = await getDocs(collection(firestore, 'blogs'));
//         const blogList = querySnapshot.docs.map((doc) => ({
//           id: doc.id,
//           ...doc.data(),
//         }));
//         setBlogs(blogList); 
//       } catch (error) {
//         console.error('Error fetching blogs:', error);
//       }
//     };

//     fetchBlogs();
//   }, []); 


//   const togglePublishStatus = async (blogId, currentStatus) => {
//     try {
//       const blogRef = doc(firestore, 'blogs', blogId);
//       await updateDoc(blogRef, {
//         published: !currentStatus,
//       });


//       setBlogs((prevBlogs) =>
//         prevBlogs.map((blog) =>
//           blog.id === blogId ? { ...blog, published: !currentStatus } : blog
//         )
//       );
//     } catch (error) {
//       console.error('Error updating publish status:', error);
//     }
//   };


//   const truncateTitle = (title) => {
//     const words = title.split(' ');
//     if (window.innerWidth <= 425 && words.length > 8) {
//       return words.slice(0, 8).join(' ') + '...';
//     }
//     return title;
//   };

//   return (
//     <Container fluid>
//       <Row xs={12} sm={12} md={12} lg={12}>
//         <Card className="card3">
//           <Row xs={12} lg={12} md={12} sm={12}>
//             <Col xs={12} lg={11} md={11} sm={12}>
//               {blogs.map((blog) => (
//                 <Row xs={12} lg={12} md={12} sm={12} key={blog.id}>
//                   <Card className="card4">
//                     <Row xs={12} lg={12} md={12} sm={12}>
//                       <Col xs={11} lg={2} md={2} sm={11}>
//                         <Image className="imgstyle" src={blog.image || im || "Not Uploaded"} />
//                       </Col>
//                       <Col xs={12} lg={10} md={10} sm={12}>
//                         <div className="card-header" style={{border:"none"}}>
//                           <p className="font1">{truncateTitle(blog.title)}</p>
//                           <button
//                             className={`button2 ${blog.published ? 'active' : 'inactive'}`}
//                             onClick={() => togglePublishStatus(blog.id, blog.published)}
//                             style={{
//                               backgroundColor: blog.published ? '#F1FFEF' : '#FFE8E2',
//                               color: blog.published ? '#4CD138' : '#EA4118',
//                             }}
//                           >
//                             {blog.published ? 'Active' : 'Deactive'}
//                           </button>
//                         </div>
//                         <Row xs={12} lg={12} md={12} sm={12}>
//                           <Col xs={12} lg={10} md={10} sm={12}>
//                             <p className="font2 truncate-content">{blog.content}</p>
//                             <p className="font2">{blog.date}</p>
//                           </Col>
//                         </Row>
//                       </Col>
//                     </Row>
//                   </Card>
//                 </Row>
//               ))}
//             </Col>
//             <Col xs={2} lg={1} md={1} sm={12}></Col>
//           </Row>
//         </Card>
//       </Row>
//     </Container>
//   );
// }
import React, { useState, useEffect } from 'react';
import { firestore } from '../../firebase';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { Container, Card, Row, Col, Image } from 'react-bootstrap';
import im from '../assest/images/table1.png';
import "../styles/OurBlogs.css";
import "../styles/OurBlogs2.css";
import "../styles/OurBlogs3.css";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const querySnapshot = await getDocs(collection(firestore, 'blogs'));
        const blogList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBlogs(blogList);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };

    fetchBlogs();
  }, []);

  const togglePublishStatus = async (blogId, currentStatus) => {
    try {
      const blogRef = doc(firestore, 'blogs', blogId);
      await updateDoc(blogRef, {
        published: !currentStatus,
      });

      setBlogs((prevBlogs) =>
        prevBlogs.map((blog) =>
          blog.id === blogId ? { ...blog, published: !currentStatus } : blog
        )
      );
    } catch (error) {
      console.error('Error updating publish status:', error);
    }
  };

  const truncateTitle = (title) => {
    const words = title.split(' ');
    if (window.innerWidth <= 425 && words.length > 8) {
      return words.slice(0, 8).join(' ') + '...';
    }
    return title;
  };

  return (
    <Container fluid>
      <Row xs={12} sm={12} md={12} lg={12}>
        <Card className="cccard3">
          <Row xs={12} lg={12} md={12} sm={12}>
            <Col xs={12} lg={11} md={11} sm={12}>
              {blogs.length === 0 ? (
                <div className="not-found-message">
                  <p>No blogs found</p>
                </div>
              ) : (
                blogs.map((blog) => (
                  <Row xs={12} lg={12} md={12} sm={12} key={blog.id}>
                    <Card className="cccard4">
                      <Row xs={12} lg={12} md={12} sm={12}>
                        <Col xs={11} lg={2} md={2} sm={11}>
                          <Image className="ccimgstyle" src={blog.image || im || "Not Uploaded"} />
                        </Col>
                        <Col xs={12} lg={10} md={10} sm={12}>
                          <div className="cccard-header" style={{ border: "none" }}>
                            <p className="ccfont1">{truncateTitle(blog.title)}</p>
                            <button
                              className={`ccbutton2 ${blog.published ? 'active' : 'inactive'}`}
                              onClick={() => togglePublishStatus(blog.id, blog.published)}
                              style={{
                                backgroundColor: blog.published ? '#F1FFEF' : '#FFE8E2',
                                color: blog.published ? '#4CD138' : '#EA4118',border:'none',marginTop:'10px'
                              }}
                            >
                              {blog.published ? 'Active' : 'Deactive'}
                            </button>
                          </div>
                          <Row xs={12} lg={12} md={12} sm={12}>
                            <Col xs={12} lg={10} md={10} sm={12}>
                              <p className="ccfont2 truncate-content">{blog.content}</p>
                              <p className="ccfont2">{blog.date}</p>
                            </Col>
                          </Row>
                        </Col>
                      </Row>
                    </Card>
                  </Row>
                ))
              )}
            </Col>
            <Col xs={2} lg={1} md={1} sm={12}></Col>
          </Row>
        </Card>
      </Row>
    </Container>
  );
}
