import { generateDailyBlogPost } from "./blog-generator";

let cronInterval: ReturnType<typeof setTimeout> | null = null;

const POSTING_DAYS = [1, 3, 5]; // Monday, Wednesday, Friday
const POST_HOUR_START = 8; // 8 AM US Eastern
const POST_HOUR_END = 10; // 10 AM US Eastern
const TIMEZONE = "America/New_York"; // Automatically handles EST/EDT

interface EasternDateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number;
}

function getEasternDateParts(date: Date): EasternDateParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    weekday: "short",
  });
  
  const parts = formatter.formatToParts(date);
  const getPart = (type: string) => parts.find(p => p.type === type)?.value || "0";
  
  const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  
  return {
    year: parseInt(getPart("year")),
    month: parseInt(getPart("month")) - 1, // 0-indexed
    day: parseInt(getPart("day")),
    hour: parseInt(getPart("hour")),
    minute: parseInt(getPart("minute")),
    weekday: dayMap[getPart("weekday")] ?? 0,
  };
}

function easternToUTC(year: number, month: number, day: number, hour: number, minute: number): Date {
  // Create a reference date in the target Eastern date
  const refDate = new Date(Date.UTC(year, month, day, 12, 0, 0)); // noon UTC as reference
  
  // Get Eastern time at this reference point to find offset
  const easternParts = getEasternDateParts(refDate);
  
  // Calculate offset: how many hours ahead is UTC from Eastern?
  // If Eastern is 7 AM when UTC is noon, offset is +5 (EST) or +4 (EDT)
  let offsetHours = 12 - easternParts.hour;
  
  // Handle day boundary
  if (easternParts.day !== day) {
    offsetHours += (easternParts.day < day ? -24 : 24);
  }
  
  // Create the UTC date
  return new Date(Date.UTC(year, month, day, hour + offsetHours, minute, 0));
}

function getNextPostTime(): Date {
  const now = new Date();
  const currentParts = getEasternDateParts(now);
  
  // Find next posting day
  let daysUntilPost = 0;
  for (let i = 0; i <= 7; i++) {
    const checkDay = (currentParts.weekday + i) % 7;
    if (POSTING_DAYS.includes(checkDay)) {
      if (i === 0 && currentParts.hour >= POST_HOUR_END) {
        continue; // Already past posting window today
      }
      daysUntilPost = i;
      break;
    }
  }
  
  // Random time between 8-10 AM Eastern
  const randomHour = POST_HOUR_START + Math.floor(Math.random() * (POST_HOUR_END - POST_HOUR_START));
  const randomMinute = Math.floor(Math.random() * 60);
  
  // Calculate target date
  const targetDate = new Date(now);
  targetDate.setDate(now.getDate() + daysUntilPost);
  const targetParts = getEasternDateParts(targetDate);
  
  let nextPost = easternToUTC(targetParts.year, targetParts.month, targetParts.day, randomHour, randomMinute);
  
  // If the calculated time is in the past, find the next posting day
  if (nextPost <= now) {
    const futureDate = new Date(targetDate);
    futureDate.setDate(futureDate.getDate() + 1);
    
    for (let i = 0; i <= 7; i++) {
      const tempDate = new Date(futureDate);
      tempDate.setDate(futureDate.getDate() + i);
      const tempParts = getEasternDateParts(tempDate);
      
      if (POSTING_DAYS.includes(tempParts.weekday)) {
        nextPost = easternToUTC(tempParts.year, tempParts.month, tempParts.day, randomHour, randomMinute);
        break;
      }
    }
  }
  
  return nextPost;
}

function scheduleNextPost(): void {
  const nextPostTime = getNextPostTime();
  const msUntilPost = nextPostTime.getTime() - Date.now();
  
  // Log both UTC and Eastern time for verification
  const easternParts = getEasternDateParts(nextPostTime);
  const easternTimeStr = `${easternParts.year}-${String(easternParts.month + 1).padStart(2, "0")}-${String(easternParts.day).padStart(2, "0")} ${String(easternParts.hour).padStart(2, "0")}:${String(easternParts.minute).padStart(2, "0")} ET`;
  
  console.log(`Next blog post scheduled for: ${easternTimeStr} (UTC: ${nextPostTime.toISOString()}, in ${Math.round(msUntilPost / 1000 / 60)} minutes)`);
  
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
    clearTimeout(cronInterval);
    cronInterval = null;
    console.log("Cron job stopped");
  }
}

export async function triggerBlogGeneration(): Promise<void> {
  console.log("Manually triggering blog generation...");
  await generateDailyBlogPost();
}
