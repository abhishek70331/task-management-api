const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
    createTask,
    getTasks
} = require("../controllers/taskController");

const router = express.Router();

router.post(
    "/",
    protect,
    createTask
);

router.get(
    "/",
    protect,
    getTasks
)

module.exports = router;