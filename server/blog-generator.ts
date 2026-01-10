import OpenAI from "openai";
import { storage } from "./storage";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const BLOG_TOPICS = [
  { category: "Culture", topics: ["Traditional festivals", "Tea ceremony", "Kimono culture", "Geisha traditions", "Shinto shrines", "Buddhist temples", "Japanese etiquette", "Seasonal celebrations", "Martial arts", "Traditional crafts"] },
  { category: "Food & Dining", topics: ["Ramen varieties", "Sushi culture", "Izakaya experience", "Japanese breakfast", "Street food", "Wagyu beef", "Sake tasting", "Kaiseki cuisine", "Regional specialties", "Food markets"] },
  { category: "Destinations", topics: ["Hidden gems in Tokyo", "Kyoto temples", "Osaka nightlife", "Hiroshima history", "Nara deer park", "Hokkaido nature", "Okinawa beaches", "Japanese Alps", "Hot spring towns", "Castle towns"] },
  { category: "Travel Tips", topics: ["JR Pass guide", "Best time to visit", "Packing essentials", "Japanese phrases", "Money tips", "Transportation", "Accommodation types", "Etiquette tips", "Safety information", "Seasonal travel"] },
  { category: "Nature", topics: ["Cherry blossom spots", "Autumn foliage", "Mount Fuji views", "Japanese gardens", "National parks", "Coastal scenery", "Mountain hiking", "Island hopping", "Wildlife encounters", "Hot springs"] },
  { category: "Modern Japan", topics: ["Pop culture", "Anime locations", "Technology trends", "Fashion districts", "Nightlife spots", "Shopping guides", "Capsule hotels", "Robot restaurants", "Gaming culture", "Contemporary art"] },
];

const COVER_IMAGES: Record<string, string[]> = {
  "Culture": [
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
    "https://images.unsplash.com/photo-1528360983277-13d401cdc186",
    "https://images.unsplash.com/photo-1545569341-9eb8b30979d9",
  ],
  "Food & Dining": [
    "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
    "https://images.unsplash.com/photo-1590559899731-a382cb8faa20",
    "https://images.unsplash.com/photo-1553621042-f6e147245754",
  ],
  "Destinations": [
    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e",
    "https://images.unsplash.com/photo-1480796927426-f609979314bd",
    "https://images.unsplash.com/photo-1542051841857-5f90071e7989",
  ],
  "Travel Tips": [
    "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d",
    "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc",
    "https://images.unsplash.com/photo-1551641506-ee5bf4cb45f1",
  ],
  "Nature": [
    "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65",
    "https://images.unsplash.com/photo-1522383225653-ed111181a951",
    "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36",
  ],
  "Modern Japan": [
    "https://images.unsplash.com/photo-1542051841857-5f90071e7989",
    "https://images.unsplash.com/photo-1503899036084-c55cdd92da26",
    "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc",
  ],
};

function getRandomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .substring(0, 80);
}

export async function generateDailyBlogPost(): Promise<void> {
  try {
    const categoryData = getRandomItem(BLOG_TOPICS);
    const topic = getRandomItem(categoryData.topics);
    const category = categoryData.category;
    
    console.log(`Generating blog post about: ${topic} (${category})`);

    const prompt = `Write a comprehensive, engaging blog post about "${topic}" for travelers visiting Japan. 

The article should be written for AA Japan Tours, a luxury private driver and travel planning service based in Tokyo. 

Requirements:
- Title: Create an SEO-friendly, compelling title (do not include quotes)
- Length: 800-1200 words
- Tone: Professional yet warm, informative, and inspiring
- Include practical tips travelers can use
- Mention how AA Japan Tours can enhance this experience where appropriate (subtly, not salesy)
- Structure with clear sections using line breaks
- Include specific locations, recommendations, or insider tips

Format your response as JSON with these exact fields:
{
  "title": "Your compelling title here",
  "excerpt": "A 2-3 sentence summary for the blog listing (150 characters max)",
  "content": "The full article content with paragraphs separated by double newlines"
}

Only respond with valid JSON, no other text.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert travel writer specializing in Japan. Write engaging, informative content that helps travelers plan amazing trips."
        },
        { role: "user", content: prompt }
      ],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No content received from OpenAI");
    }

    const blogData = JSON.parse(content);
    const slug = generateSlug(blogData.title) + "-" + Date.now().toString(36);
    const coverImages = COVER_IMAGES[category] || COVER_IMAGES["Culture"];
    const coverImage = getRandomItem(coverImages) + "?w=1200";

    const newPost = await storage.createBlogPost({
      slug,
      title: blogData.title,
      excerpt: blogData.excerpt.substring(0, 200),
      content: blogData.content,
      category,
      coverImageUrl: coverImage,
      authorName: "AA Japan Tours",
      isPublished: true,
      publishedAt: new Date(),
    });

    console.log(`Blog post created: ${newPost.title} (ID: ${newPost.id})`);
  } catch (error) {
    console.error("Error generating blog post:", error);
    throw error;
  }
}

export async function seedInitialBlogPosts(): Promise<void> {
  const existingPosts = await storage.getAllBlogPosts();
  
  if (existingPosts.length >= 5) {
    console.log("Blog posts already seeded, skipping...");
    return;
  }

  console.log("Seeding initial blog posts...");
  
  for (let i = 0; i < 5; i++) {
    try {
      await generateDailyBlogPost();
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`Failed to generate post ${i + 1}:`, error);
    }
  }
  
  console.log("Initial blog posts seeded successfully");
}
