import express from 'express';
import { scheduleMessage } from '../controllers/messageController.js';

const router = express.Router();

router.post('/send', scheduleMessage);
router.get("/", (req, res) => {
    console.log("📬 /message GET hit");
    res.send("Testing");
});

export default router;