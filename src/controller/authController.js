const bcrypt = require("bcryptjs");
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ username, password: hashedPassword, role });
    await newUser.save();

    console.log("user registered");

    res
      .status(201)
      .json({ message: `User registered with username ${username}` });
  } catch (error) {
    console.error("Register Error: ", error);
    res.status(500).json({ message: "Error occured" });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if(!user){
        return res.status(404).json({mesage:`User with username ${username} not found` });
        console.log("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch){
        return res.status(400).json({message: "Invalid Credential"});
        alert("Invalid password");
    }

    const token = jwt.sign(
        {id:user._id, role:user.role},
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
    );

    res.status(200).json({token});

  } catch (error) {
    res.status(500).json({ message: "something went wrong" });
    console.log(error);
  }
};

module.exports = { register, login };
