import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import LayoutUpload from "./AdminProjects";
function AdminDashboard() {
  const navigate = useNavigate();

  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [editingMember, setEditingMember] = useState(null);
  const [formData, setFormData] = useState({});
  const [transferData, setTransferData] = useState({ memberId: "", targetId: "" });
  const [searchQuery, setSearchQuery] = useState("");

  // 🔐 Protect route
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) navigate("/admin/login");
  }, [navigate]);

  // 📌 Fetch members
  useEffect(() => {
    axios.get("http://localhost:5000/members").then((res) => {
      setMembers(res.data);
      setFilteredMembers(res.data);
    });
  }, []);

  // 🔍 Handle search
  useEffect(() => {
    if (!searchQuery) {
      setFilteredMembers(members);
    } else {
      const q = searchQuery.toLowerCase();
      setFilteredMembers(
        members.filter(
          (m) =>
            m.Id?.toLowerCase().includes(q) ||
            m.name?.toLowerCase().includes(q) ||
            m.mobileNo?.toLowerCase().includes(q)
        )
      );
    }
  }, [searchQuery, members]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditClick = (member) => {
    setEditingMember(member._id);
    setFormData(member);
  };

  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5000/members/${editingMember}`, formData);
      setMembers((prev) =>
        prev.map((m) => (m._id === editingMember ? { ...m, ...formData } : m))
      );
      setEditingMember(null);
    } catch (err) {
      alert("Error saving changes");
    }
  };

  const handleTransfer = async () => {
    try {
      await axios.post("http://localhost:5000/members/transfer", transferData);
      const res = await axios.get("http://localhost:5000/members");
      setMembers(res.data);
      setTransferData({ memberId: "", targetId: "" });
      alert("Team transferred successfully");
    } catch (err) {
      alert(err.response?.data?.error || "Transfer failed");
    }
  };

  return (
    <div style={{ padding: "20px", fontSize: "14px" }}>
      {/* Home Button */}
      <div style={{ marginBottom: "15px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "6px 12px",
            backgroundColor: "#0d6efd",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "14px"
          }}
        >
          🏠 Home
        </button>
      </div>

      <h2 style={{ fontSize: "20px", marginBottom: "15px" }}>Admin Dashboard</h2>

      {/* Search */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Search by ID, Name, or Mobile..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ padding: "4px", width: "220px", fontSize: "14px" }}
        />
      </div>




<div style={{ padding: "20px", fontSize: "14px" }}>
      {/* existing dashboard content ... */}

      {/* Layout Upload Section */}
      <LayoutUpload />
    </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
  <table
    border="1"
    style={{
      width: "990px", // reduced width
      textAlign: "center",
      fontSize: "15px",
      borderCollapse: "collapse"
    }}
  >
        <thead>
          <tr>
            <th>S.No</th>
            <th>Member Id</th>
            <th>Password</th>
            <th>Name</th>
            <th>Cader</th>
            <th>Mobile</th>
            <th>  Account Number  </th>
            <th>Bank Name</th>
            <th>Branch</th>
            <th>IFSC Code</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
          {filteredMembers.map((m, index) => (
            <tr key={m._id}>
              <td>{index + 1}</td>
              <td>{m.Id}</td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="password" value={formData.password || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.password
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="name" value={formData.name || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.name
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="cader" value={formData.cader || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.cader
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="mobileNo" value={formData.mobileNo || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.mobileNo
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="accountNo" value={formData.accountNo || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.accountNo
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="bankName" value={formData.bankName || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.bankName
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="branch" value={formData.branch || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.branch
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <input type="text" name="ifscCode" value={formData.ifscCode || ""} onChange={handleInputChange} style={{width:"100px"}} />
                ) : (
                  m.ifscCode
                )}
              </td>
              <td>
                {editingMember === m._id ? (
                  <>
                    <button onClick={handleSave} style={{padding:"4px 4px", marginRight:"2px"}}>Save</button>
                    <button onClick={() => setEditingMember(null)} style={{padding:"4px 4px"}}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => handleEditClick(m)} >Edit</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
          </div>
      {/* Transfer Section */}
      <div style={{ marginTop: "15px", border: "1px solid #ccc", padding: "8px", fontSize: "14px" }}>
        <h3 style={{ fontSize: "16px" }}>Transfer Team</h3>
        <input
          type="text"
          placeholder="Member ID to transfer"
          value={transferData.memberId}
          onChange={(e) => setTransferData((prev) => ({ ...prev, memberId: e.target.value }))}
          style={{width:"150px", marginRight:"5px", padding:"4px"}}
        />
        <input
          type="text"
          placeholder="Target Member ID"
          value={transferData.targetId}
          onChange={(e) => setTransferData((prev) => ({ ...prev, targetId: e.target.value }))}
          style={{width:"150px", marginRight:"5px", padding:"4px"}}
        />
        <button onClick={handleTransfer} style={{padding:"6px 12px"}}>Transfer</button>
      </div>
    </div>
  );
}

export default AdminDashboard;
