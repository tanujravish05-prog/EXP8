const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

let refreshTokens = [];

// REGISTER
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashed,
      role
    });

    await user.save();
    res.json({ message: "Registered Successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ message: "Wrong password" });

  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    "SECRET_KEY",
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: user._id },
    "REFRESH_SECRET",
    { expiresIn: "7d" }
  );

  refreshTokens.push(refreshToken);

  res.json({ accessToken, refreshToken, user });
};

// REFRESH TOKEN
exports.refresh = (req, res) => {
  const { token } = req.body;

  if (!refreshTokens.includes(token)) {
    return res.status(403).json({ message: "Invalid refresh token" });
  }

  jwt.verify(token, "REFRESH_SECRET", (err, user) => {
    if (err) return res.status(403).json({ message: "Expired token" });

    const newAccessToken = jwt.sign(
      { id: user.id },
      "SECRET_KEY",
      { expiresIn: "15m" }
    );

    res.json({ accessToken: newAccessToken });
  });
};

// ADMIN
exports.getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// USER PROFILE
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json(user);
};