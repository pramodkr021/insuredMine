import os from 'os-utils';
import { exec } from 'child_process';
import { cpuLoad, monitorInterval } from '../constants.js';

const threshold = cpuLoad;
const interval = monitorInterval;
const processName = 'insuredmine'; 

function monitor() {
    os.cpuUsage((v) => {
        const usage = v * 100;
        const time = new Date().toISOString();
        console.log(`[${time}] CPU Usage: ${usage.toFixed(2)}%`);

        if (usage > threshold) {
            console.log(`[${time}] High CPU usage detected: ${usage.toFixed(2)}%`);
            exec(`pm2 restart ${processName}`, (error, stdout, stderr) => {
                if (error) {
                    console.error(`[${time}] Failed to restart ${processName}:`, error.message);
                    return;
                }
                console.log(`[${time}] ${processName} restarted due to high CPU usage.`);
            });
        }
    });
}

setInterval(monitor, interval);