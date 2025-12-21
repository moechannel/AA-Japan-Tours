import { generateDailyBlogPost } from "./blog-generator";

let cronInterval: ReturnType<typeof setInterval> | null = null;

export function startDailyCron(): void {
  if (cronInterval) {
    console.log("Cron already running");
    return;
  }

  console.log("Starting daily blog generation cron job...");
  
  const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
  
  cronInterval = setInterval(async () => {
    console.log("Running scheduled blog generation...");
    try {
      await generateDailyBlogPost();
      console.log("Scheduled blog post generated successfully");
    } catch (error) {
      console.error("Scheduled blog generation failed:", error);
    }
  }, TWENTY_FOUR_HOURS);

  console.log("Daily blog cron job started - will generate a new post every 24 hours");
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
