const express = require("express");
const router = express.Router();

const {
  getNotifications,
  sendNotification,
  markAsRead,
  getUnreadCount,
} = require("../controllers/notificationController");

router.get("/", getNotifications);
router.post("/send", sendNotification);
router.put("/read/:id", markAsRead);
router.get("/unread-count", getUnreadCount);

module.exports = router;