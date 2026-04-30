const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createChannel,
  getChannels,
  joinChannel,
} = require("../controllers/channelController");

router.post("/", auth, createChannel);
router.get("/public", auth, getChannels);
router.post("/:id/join", auth, joinChannel);

module.exports = router;