exports.getProfile = async (req, res) => {
    res.json({
        msg: "Protected route accessed",
        user: req.user
    });
};
