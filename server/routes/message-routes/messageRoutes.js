const express = require("express");
const { createMessage, getMessages, deleteMessage } = require("../../controllers/message-controller/messageController");
 
const router = express.Router();

// Public route
router.post("/", createMessage);

// Admin routes
router.get("/", getMessages);
router.delete("/:id", deleteMessage);

module.exports = router;
