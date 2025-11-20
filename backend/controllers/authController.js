const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { registerValidator, loginValidator } = require("../validators/authValidator");

// Store refresh tokens temporarily (or use DB/Redis)
let refreshTokens = [];

// ---------------- REGISTER ----------------
exports.register = async (req, res) => {
    try {
        const { error } = registerValidator(req.body);
        if (error) return res.status(400).json({ msg: error.details[0].message });

        const { name, email, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing) return res.status(400).json({ msg: "Invalid credentials" });

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashed,
        });

        res.status(201).json({ msg: "User registered", user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ---------------- LOGIN ----------------
exports.login = async (req, res) => {
    try {
        const { error } = loginValidator(req.body);
        if (error) return res.status(400).json({ msg: error.details[0].message });

        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

        const accessToken = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        const refreshToken = jwt.sign(
            { id: user._id },
            process.env.JWT_REFRESH_SECRET,
            { expiresIn: "7d" }
        );

        refreshTokens.push(refreshToken);

        res.json({
            msg: "Login successful",
            accessToken,
            refreshToken,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// ---------------- REFRESH TOKEN ----------------
exports.refreshToken = async (req, res) => {
    const { token } = req.body;

    if (!token) return res.status(401).json({ msg: "No token provided" });
    if (!refreshTokens.includes(token))
        return res.status(403).json({ msg: "Invalid refresh token" });

    try {
        const verified = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

        const newAccessToken = jwt.sign(
            { id: verified.id },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        res.json({ accessToken: newAccessToken });
    } catch (err) {
        res.status(403).json({ msg: "Invalid token" });
    }
};

// ---------------- LOGOUT ----------------
exports.logout = async (req, res) => {
    const { token } = req.body;
    refreshTokens = refreshTokens.filter(t => t !== token);
    res.json({ msg: "Logged out" });
};
