const express = require("express");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/attendance", auth, (req, res) => {
    res.json({
        message: "Attendance Marked Successfully"
    });
});

module.exports = router;