const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


const registerUser = async (req, res) => {
  const { userName, userEmail, password, role } = req.body;

  const existingUser = await User.findOne({
    $or: [{ userEmail }, { userName }],
  });

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "User name or user email already exists",
    });
  }
  const hashPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    userName,
    userEmail,
    role,
    password: hashPassword,
  });

  await newUser.save();

  return res.status(201).json({
    success: true,
    message: "User registered successfully!",
  });

}

const loginUser = async (req, res) => {
  const { userEmail, password } = req.body;

  const checkUser = await User.findOne({ userEmail });

  if (!checkUser || !(await bcrypt.compare(password, checkUser.password))) {
    return res.status(401).json({
      success: false,
      message: "Invalid credentials",
    });
  }

  const accessToken = jwt.sign(
    {
      _id: checkUser._id,
      userName: checkUser.userName,
      userEmail: checkUser.userEmail,
      role: checkUser.role,
    },
    "JWT_SECRET",
    { expiresIn: "120m" }
  );

  res.status(200).json({
    success: true,
    message: "Logged in successfully",
    data: {
      accessToken,
      user: {
        _id: checkUser._id,
        userName: checkUser.userName,
        userEmail: checkUser.userEmail,
        role: checkUser.role,
      },
    },
  });
};

const addNewAdmin = async (req, res) => {
  try {
    const { userName, userEmail, password } = req.body;

    // validate required fields
    if (!userName || !userEmail || !password) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // check if email already exists
    const existingUser = await User.findOne({ userEmail });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "User already exists with this email" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create instructor
    const newAdmin = new User({
      userName,
      userEmail,
      password: hashedPassword,
      role: "instructor",
    });

    await newAdmin.save();

    return res.status(201).json({
      success: true,
      message: "Instructor created successfully",
      data: {
        _id: newAdmin._id,
        userName: newAdmin.userName,
        userEmail: newAdmin.userEmail,
        role: newAdmin.role,
      },
    });
  } catch (error) {
    console.error("Error in addNewAdmin:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

 

module.exports = { registerUser, loginUser, addNewAdmin };