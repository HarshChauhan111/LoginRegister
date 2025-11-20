const User = require("../models/User");

exports.getProfile = async (req, res) => {
    try {
        // req.user.id comes from the JWT token
        const user = await User.findById(req.user.id).select("-password");
        
        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        }
        
        res.json({
            msg: "Protected route accessed",
            user: user
        });
    } catch (error) {
        res.status(500).json({ msg: "Server error", error: error.message });
    }
};
