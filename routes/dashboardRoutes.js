const express = require("express");
const {protect} = require("../middleware/authMiddleware");
const {getDashboardData} = require("../controllers/dashboardController");



const router = express.Router();

router.get("/test", (req, res) => {
    res.json({ message: "Dashboard routes are working!", timestamp: new Date() });
});

router.get("/",protect,getDashboardData);

module.exports = router;