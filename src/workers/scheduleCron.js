import cron from 'node-cron';
import Message from '../models/Message.js';

export function scheduleMessageInsert(message, scheduledDate) {
    const cronTime = `${scheduledDate.getUTCMinutes()} ${scheduledDate.getUTCHours()} ${scheduledDate.getUTCDate()} ${scheduledDate.getUTCMonth() + 1} *`;

    cron.schedule(cronTime, async () => {
        try {
            await Message.create({ message, scheduledAt: scheduledDate });
            console.log(`Message inserted at ${new Date().toISOString()}`);
        } catch (error) {
            console.error(`Failed to insert scheduled message: ${error.message}`);
        }
    }, {
        timezone: 'UTC'
    });

    console.log(`Message scheduled for ${scheduledDate.toISOString()}`);
}
