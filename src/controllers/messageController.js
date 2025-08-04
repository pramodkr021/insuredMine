import { scheduleMessageInsert } from "../workers/scheduleCron.js";

export const scheduleMessage = (req, res) => {
    const { message, day, time } = req.body;

    if (!message || !day || !time) {
        return res.status(400).json({ error: 'message, day, and time are required' });
    }

    const daysOfWeek = {
        sunday: 0, monday: 1, tuesday: 2, wednesday: 3,
        thursday: 4, friday: 5, saturday: 6
    };

    const targetDay = daysOfWeek[day.toLowerCase()];
    if (targetDay === undefined) {
        return res.status(400).json({ error: 'Invalid day provided' });
    }

    const [hour, minute] = time.split(':').map(Number);
    if (isNaN(hour) || isNaN(minute)) {
        return res.status(400).json({ error: 'Invalid time format. Use HH:MM' });
    }

    const now = new Date();
    let scheduledDate = new Date(now);
    scheduledDate.setHours(hour, minute, 0, 0);

    // Roll forward to next occurrence of the target day
    while (scheduledDate.getDay() !== targetDay || scheduledDate <= now) {
        scheduledDate.setDate(scheduledDate.getDate() + 1);
    }

    scheduleMessageInsert(message, scheduledDate);

    return res.status(200).json({
        message: 'Message scheduled successfully',
        scheduledAt: scheduledDate.toISOString()
    });
};
