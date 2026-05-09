const pool = require("../utils/db");
const notificationQueue = require("../services/queueService");

/**
 * GET ALL NOTIFICATIONS
 */
const getNotifications = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM notifications
      ORDER BY created_at DESC
    `);

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * SEND NOTIFICATION (NOW USING BULLMQ)
 */
const sendNotification = async (req, res) => {
  try {
    const { studentId, title, message, notificationType } = req.body;

    const job = await notificationQueue.add("send-notification", {
      studentId,
      title,
      message,
      notificationType,
    });

    console.log("📦 JOB CREATED:", job.id);

    res.json({
      success: true,
      message: "Notification queued",
      jobId: job.id,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
/**
 * MARK AS READ
 */
const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      `
      UPDATE notifications
      SET is_read = true
      WHERE id = $1
      `,
      [id]
    );

    res.json({
      success: true,
      message: "Notification marked as read",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

/**
 * UNREAD COUNT
 */
const getUnreadCount = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT COUNT(*) FROM notifications WHERE is_read = false
    `);

    res.json({
      success: true,
      unread: parseInt(result.rows[0].count, 10),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  getNotifications,
  sendNotification,
  markAsRead,
  getUnreadCount,
};