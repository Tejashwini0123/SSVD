const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const Member = require("./models/Member");
const authRoutes = require("./routes/auth");
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));
const layoutsRoutes = require("./routes/layouts");
app.use("/layouts", layoutsRoutes);
mongoose.connect("mongodb+srv://members_db_user:q8zoNenbMSUdOFMQ@cluster0.2h5relt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error(err));
app.use("/auth", authRoutes);
app.post("/enroll", async (req, res) => {

    const {
      name, gender, dob, nominee, relationship, address, mobileNo,
      panNo, aadharNo,referenceNo, cader, accountNo, bankName, branch, ifscCode
    } = req.body;
     try {
    let refMember = null;
if (referenceNo) {
  refMember = await Member.findOne({ Id: referenceNo }); // searching by your generated Id
  if (!refMember) {
    return res.status(400).json({ error: "❌ Reference member not found" });
  }
}
    let Id;
let exists = true;
while (exists) {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  Id = `SSV${randomNum}`;
  exists = await Member.findOne({ Id });
}

    // ✅ generate password (can be random or default)
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const password = `${randomNum}`;
    const parentMember = referenceNo ? await Member.findOne({ Id: referenceNo }) : null;
    const newMember = new Member({
  Id,
  name,
  gender,
  dob,
  nominee,
  relationship,
  address,
  mobileNo,
  panNo,
  aadharNo,
  referenceNo: referenceNo || null,  // store ObjectId
  parent_id: parentMember ? parentMember._id : null,
  cader,
  accountNo,
  bankName,
  branch,
  ifscCode,
  password,
});


    await newMember.save();

    res.json({ message: "✅ Member enrolled successfully", Id,name,cader, password });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ✅ Get member by Id
app.get("/members/:Id", async (req, res) => {
  try {
    const member = await Member.findOne({ Id: req.params.Id });
    if (!member) {
      return res.status(404).json({ error: "Member not found" });
    }
    res.json(member);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/members", async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/member/:referenceNo", async (req, res) => {
  const { referenceNo } = req.params;

  try {
    const member = await Member.findOne({ Id: referenceNo }); // assuming Id is your referenceNo
    if (!member) {
      return res.status(404).json({ error: "Member not found" });
    }

    res.json({
      cader: member.cader,
      name: member.name,
      Id: member.Id,
      // you can send other fields if needed
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
// Update member by ID
app.put("/members/:id", async (req, res) => {
  try {
    const updatedMember = await Member.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // return updated doc
    );
    res.json(updatedMember);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/members/search", async (req, res) => {
  const { value } = req.query;

  try {
    const members = await Member.find({
      $or: [
        { Id: value }, // exact match
        { name: { $regex: value, $options: "i" } }, // partial + case-insensitive
        { mobileNo: value } // exact match
      ]
    });

    res.json(members);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
});

// POST /members/transfer
app.post("/members/transfer", async (req, res) => {
  const { memberId, targetId } = req.body;

  if (!memberId || !targetId) {
    return res.status(400).json({ error: "Both memberId and targetId are required" });
  }

  try {
    // 1️⃣ Find the member to transfer
    const member = await Member.findOne({ Id: memberId });
    if (!member) return res.status(404).json({ error: "Member to transfer not found" });

    // 2️⃣ Find the target member (new parent)
    const target = await Member.findOne({ Id: targetId });
    if (!target) return res.status(404).json({ error: "Target member not found" });

    // 3️⃣ Update the member's referenceNo (business Id) and parent_id (Mongo ObjectId)
    await Member.updateOne(
      { Id: memberId },
      { referenceNo: target.Id, parent_id: target._id }
    );

    // 4️⃣ Subordinates remain unchanged
    // Their referenceNo and parent_id continue pointing to their direct parent
    // Keeps full subtree intact

    res.json({ message: "Team transferred successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


app.get("/members/under/:parentId", async (req, res) => {
  try {
    const parentId = req.params.parentId;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(parentId)) {
      return res.status(400).json({ error: "Invalid parentId" });
    }

    // Convert string to ObjectId
    const members = await Member.find({ parent_id: new mongoose.Types.ObjectId(parentId) });

    if (!members || members.length === 0) {
      return res.status(404).json({ error: "No members found for this parent" });
    }

    res.json(members);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
