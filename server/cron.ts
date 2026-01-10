import { generateDailyBlogPost } from "./blog-generator";

let cronInterval: ReturnType<typeof setInterval> | null = null;

const POSTING_DAYS = [1, 3, 5]; // Monday, Wednesday, Friday
const POST_HOUR_START = 8; // 8 AM US Eastern
const POST_HOUR_END = 10; // 10 AM US Eastern

function getNextPostTime(): Date {
  const now = new Date();
  const estOffset = -5; // US Eastern Standard Time (adjust for DST if needed)
  const utcHour = now.getUTCHours();
  const estHour = (utcHour + estOffset + 24) % 24;
  const currentDay = now.getUTCDay();
  
  // Find next posting day
  let daysUntilPost = 0;
  for (let i = 0; i <= 7; i++) {
    const checkDay = (currentDay + i) % 7;
    if (POSTING_DAYS.includes(checkDay)) {
      if (i === 0 && estHour >= POST_HOUR_END) {
        continue; // Already past posting window today
      }
      daysUntilPost = i;
      break;
    }
  }
  
  // Random time between 8-10 AM EST
  const randomHour = POST_HOUR_START + Math.random() * (POST_HOUR_END - POST_HOUR_START);
  const postHourUTC = (randomHour - estOffset + 24) % 24;
  
  const nextPost = new Date(now);
  nextPost.setUTCDate(now.getUTCDate() + daysUntilPost);
  nextPost.setUTCHours(Math.floor(postHourUTC), Math.floor((postHourUTC % 1) * 60), 0, 0);
  
  // If the calculated time is in the past, move to next posting day
  if (nextPost <= now) {
    return getNextPostTimeFromDate(nextPost);
  }
  
  return nextPost;
}

function getNextPostTimeFromDate(fromDate: Date): Date {
  const next = new Date(fromDate);
  next.setUTCDate(next.getUTCDate() + 1);
  
  for (let i = 0; i <= 7; i++) {
    const checkDay = (next.getUTCDay() + i) % 7;
    if (POSTING_DAYS.includes(checkDay)) {
      next.setUTCDate(next.getUTCDate() + i);
      break;
    }
  }
  
  const estOffset = -5;
  const randomHour = POST_HOUR_START + Math.random() * (POST_HOUR_END - POST_HOUR_START);
  const postHourUTC = (randomHour - estOffset + 24) % 24;
  next.setUTCHours(Math.floor(postHourUTC), Math.floor((postHourUTC % 1) * 60), 0, 0);
  
  return next;
}

function scheduleNextPost(): void {
  const nextPostTime = getNextPostTime();
  const msUntilPost = nextPostTime.getTime() - Date.now();
  
  console.log(`Next blog post scheduled for: ${nextPostTime.toISOString()} (in ${Math.round(msUntilPost / 1000 / 60)} minutes)`);
  
  cronInterval = setTimeout(async () => {
    console.log("Running scheduled blog generation...");
    try {
      await generateDailyBlogPost();
      console.log("Scheduled blog post generated successfully");
    } catch (error) {
      console.error("Scheduled blog generation failed:", error);
    }
    // Schedule next post
    scheduleNextPost();
  }, msUntilPost);
}

export function startDailyCron(): void {
  if (cronInterval) {
    console.log("Cron already running");
    return;
  }

  console.log("Starting blog generation scheduler (Mon/Wed/Fri 8-10 AM US Eastern)...");
  scheduleNextPost();
}

export function stopCron(): void {
  if (cronInterval) {
    clearInterval(cronInterval);
    cronInterval = null;
    console.log("Cron job stopped");
  }
}

export async function triggerBlogGeneration(): Promise<void> {
  console.log("Manually triggering blog generation...");
  await generateDailyBlogPost();
}
