import React from 'react'

function Cloundinay() {
    const handleUpload = () => {
        window.cloudinary.openUploadWidget(
          {
            cloudName: 'djnps5fq4',  // Replace with your Cloudinary cloud name
            uploadPreset: 'react_dummy',  // Replace with your upload preset
            sources: ['local', 'url', 'camera'],
            showAdvancedOptions: false,
            cropping: false,
            multiple: false,
            defaultSource: 'local',
          },
          (error, result) => {
            if (error) {
              console.error("Upload error:", error);
            } else if (result && result.event === "success") {
              // Handle the successful upload result
              console.log("Uploaded image URL:", result.info.secure_url);
              // You can now save this URL to Firestore or do something else with it
            }
          }
        );
      };
    
      return (
        <div>
          <button onClick={handleUpload}>Upload Image</button>
        </div>
      );
}

export default Cloundinay