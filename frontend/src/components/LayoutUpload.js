import React, { useState } from "react";

function LayoutUpload() {
  const [layoutName, setLayoutName] = useState("");
  const [file, setFile] = useState(null);
  const [booked, setBooked] = useState("");
  const [onHold, setOnHold] = useState("");
  const [message, setMessage] = useState("");

  const handleLayoutUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage("❌ Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("name", layoutName);
    formData.append("image", file);

    if (booked) formData.append("booked", booked.split(",").map((n) => parseInt(n.trim())));
    if (onHold) formData.append("onHold", onHold.split(",").map((n) => parseInt(n.trim())));

    try {
      const res = await fetch("http://localhost:5000/layouts/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Layout uploaded successfully!");
        console.log(data);
        setLayoutName("");
        setFile(null);
        setBooked("");
        setOnHold("");
      } else {
        setMessage("❌ Upload failed: " + data.error);
      }
    } catch (err) {
      setMessage("❌ Server error");
    }
  };

  return (
    <div style={{ marginTop: "30px", padding: "15px", border: "1px solid #ccc" }}>
      <h3>📤 Upload New Layout</h3>
      <form onSubmit={handleLayoutUpload}>
        <div>
          <input
            type="text"
            placeholder="Layout Name"
            value={layoutName}
            onChange={(e) => setLayoutName(e.target.value)}
            required
          />
        </div>
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="Booked plots (comma separated)"
            value={booked}
            onChange={(e) => setBooked(e.target.value)}
          />
        </div>
        <div>
          <input
            type="text"
            placeholder="On Hold plots (comma separated)"
            value={onHold}
            onChange={(e) => setOnHold(e.target.value)}
          />
        </div>
        <button type="submit" style={{ marginTop: "8px" }}>
          Upload
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default LayoutUpload;
