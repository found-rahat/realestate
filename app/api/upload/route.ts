import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// Ensure the uploads directory exists
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const IMAGES_DIR = path.join(UPLOADS_DIR, "images");

// Create directories if they don't exist
async function ensureDirectories() {
  try {
    await fs.access(UPLOADS_DIR);
  } catch {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
  }
  
  try {
    await fs.access(IMAGES_DIR);
  } catch {
    await fs.mkdir(IMAGES_DIR, { recursive: true });
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureDirectories();

    const formData = await request.formData();
    const images = formData.getAll("images") as File[];

    if (!images || images.length === 0) {
      return new Response(
        JSON.stringify({ error: "No images provided" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Limit to 10 images per upload
    if (images.length > 10) {
      return new Response(
        JSON.stringify({ error: "Maximum 10 images allowed per upload" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const uploadedImagePaths: string[] = [];

    for (let i = 0; i < images.length; i++) {
      const image = images[i];

      // Validate file type
      if (!image.type.startsWith("image/")) {
        return new Response(
          JSON.stringify({ error: `File ${i + 1} is not an image` }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Limit file size to 10MB
      if (image.size > 10 * 1024 * 1024) {
        return new Response(
          JSON.stringify({ error: `File ${i + 1} exceeds 10MB limit` }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Generate unique filename with timestamp and random string
      const timestamp = Date.now();
      const randomString = Math.random().toString(36).substring(2, 9);
      const fileExtension = path.extname(image.name) || ".jpg";
      const filename = `${timestamp}_${randomString}${fileExtension}`;
      const filePath = path.join(IMAGES_DIR, filename);

      // Read the file buffer and write to the uploads directory
      const buffer = Buffer.from(await image.arrayBuffer());
      await fs.writeFile(filePath, buffer);

      // Store the relative path to the image (to be saved in the database)
      uploadedImagePaths.push(`/uploads/images/${filename}`);
    }

    return new Response(
      JSON.stringify({
        message: "Images uploaded successfully",
        imagePaths: uploadedImagePaths,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error uploading images:", error);
    return new Response(
      JSON.stringify({ error: "Failed to upload images" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}