const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
    Id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  gender: { type: String },
  dob: { type: String },
  nominee: { type: String },
  relationship: { type: String },
  address: { type: String },
  mobileNo: { type: String, required: true, unique: true },
  panNo: { type: String, unique: true },
  aadharNo: { type: String, unique: true },
  referenceNo: { 
  type: String,
  required: false 
},
  parent_id: { type: mongoose.Schema.Types.ObjectId, ref: "Member", required: false }, 
  cader: { type: String },
  accountNo: { type: String },
  bankName: { type: String },
  branch: { type: String },
  ifscCode: { type: String },
  password: { type: String, required: true }
});

const Member = mongoose.model("Member", memberSchema);

module.exports = Member;
