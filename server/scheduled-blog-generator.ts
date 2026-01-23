import { generateDailyBlogPost } from "./blog-generator";

async function main() {
  console.log("=== Scheduled Blog Generation ===");
  console.log("Time:", new Date().toISOString());
  
  try {
    await generateDailyBlogPost();
    console.log("Blog post generated successfully!");
  } catch (error: any) {
    console.error("Error generating blog post:", error.message);
    process.exit(1);
  }
  
  console.log("Scheduled blog generation complete.");
  process.exit(0);
}

main();
