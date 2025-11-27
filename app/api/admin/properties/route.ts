import { NextRequest } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    // Check if this is a multipart form request (for file uploads)
    if (request.headers.get("content-type")?.includes("multipart/form-data")) {
      // Handle multipart request with files
      const formData = await request.formData();

      // Extract text fields
      const title = formData.get("title") as string;
      const address = formData.get("address") as string;
      const price = formData.get("price") as string;
      const bedrooms = formData.get("bedrooms") as string;
      const bathrooms = formData.get("bathrooms") as string;
      const sqft = formData.get("sqft") as string;
      const description = formData.get("description") as string;
      const features = formData.get("features") as string;
      const propertyType = formData.get("propertyType") as string;
      const yearBuilt = formData.get("yearBuilt") as string;
      const parking = formData.get("parking") as string;
      const heating = formData.get("heating") as string;
      const cooling = formData.get("cooling") as string;
      const map_placeholder = formData.get("map_placeholder") as string;
      const status = formData.get("status") as string;
      const user_id = formData.get("user_id") as string;

      // Validate required fields
      if (!title || !address || !price || !bedrooms || !bathrooms || !sqft) {
        return new Response(
          JSON.stringify({ error: "Missing required fields" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Extract image files
      const images = formData.getAll("images") as File[];
      let imagePaths: string[] = [];

      if (images && images.length > 0) {
        // Upload images to server and get paths
        const uploadFormData = new FormData();
        for (const image of images) {
          uploadFormData.append("images", image);
        }

        // Make an internal request to the upload API
        const uploadResponse = await fetch(
          `${request.url.replace("/admin/properties", "/upload")}`,
          {
            method: "POST",
            body: uploadFormData,
          }
        );

        if (!uploadResponse.ok) {
          throw new Error("Failed to upload images");
        }

        const uploadResult = await uploadResponse.json();
        imagePaths = uploadResult.imagePaths || [];
      } else {
        // Use a default placeholder if no images provided
        imagePaths = ["/images/placeholder1.jpg"];
      }

      // Create the property in the database using the PropertiesList model
      const newProperty = await prisma.propertiesList.create({
        data: {
          property_title: title,
          address,
          prices: parseFloat(price),
          count_beds: parseInt(bedrooms),
          count_bath: parseFloat(bathrooms),
          size: parseInt(sqft),
          description: description || "", // Limit description to 255 characters to stay within VARCHAR limit
          multiple_image: imagePaths, // Store the uploaded image paths
          year_built: yearBuilt ? parseInt(yearBuilt) : 0,
          parking: parking ? Boolean(parking) : null,
          heating: heating ? Boolean(heating) : null,
          cooling: cooling ? Boolean(cooling) : null,
          map_placeholder: map_placeholder || "",
          status:
            ((status.toLowerCase() === "sold"
              ? "sold"
              : status.charAt(0).toUpperCase() + status.slice(1)) as any) ||
            "Active", // Match enum format: sold (lowercase), Active/Pending (capitalized)
          user_id: parseInt(user_id), // Need to ensure user exists, in a real app this would be from auth
        },
      });

      return new Response(
        JSON.stringify({
          message: "Property created successfully",
          property: newProperty,
        }),
        { status: 201, headers: { "Content-Type": "application/json" } }
      );
    } else {
      // Handle JSON request (for backward compatibility)
      const {
        title,
        address,
        price,
        bedrooms,
        bathrooms,
        sqft,
        description,
        features,
        propertyType,
        yearBuilt,
        parking,
        heating,
        cooling,
        map_placeholder,
        status,
        multiple_images,
        user_id, // Assuming this is coming from authentication
      } = await request.json();

      // Validate required fields
      if (!title || !address || !price || !bedrooms || !bathrooms || !sqft) {
        return new Response(
          JSON.stringify({ error: "Missing required fields" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      // Create the property in the database using the PropertiesList model
      const newProperty = await prisma.propertiesList.create({
        data: {
          property_title: title,
          address,
          prices: price,
          count_beds: bedrooms,
          count_bath: bathrooms,
          size: sqft,
          description: description ? description.substring(0, 255) : "", // Limit description to 255 characters to stay within VARCHAR limit
          // Use multiple images if provided, otherwise use a default
          multiple_image:
            multiple_images &&
            Array.isArray(multiple_images) &&
            multiple_images.length > 0
              ? multiple_images
              : ["/images/placeholder1.jpg"],
          year_built: yearBuilt || 0,
          parking: parking ? Boolean(parking) : null,
          heating: heating ? Boolean(heating) : null,
          cooling: cooling ? Boolean(cooling) : null,
          map_placeholder: map_placeholder || "",
          status:
            ((status.toLowerCase() === "sold"
              ? "sold"
              : status.charAt(0).toUpperCase() + status.slice(1)) as any) ||
            "Active", // Match enum format: sold (lowercase), Active/Pending (capitalized)
          user_id: user_id, // Need to ensure user exists, in a real app this would be from auth
        },
      });

      return new Response(
        JSON.stringify({
          message: "Property created successfully",
          property: newProperty,
        }),
        { status: 201, headers: { "Content-Type": "application/json" } }
      );
    }
  } catch (error) {
    console.error("Error creating property:", error);
    return new Response(
      JSON.stringify({ error: "Failed to create property" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  } finally {
    await prisma.$disconnect();
  }
}

// Add a GET endpoint to fetch properties
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const offset = (page - 1) * limit;

    const properties = await prisma.propertiesList.findMany({
      skip: offset,
      take: limit,
      include: {
        user: true, // Include user information if needed
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const total = await prisma.propertiesList.count();

    return new Response(
      JSON.stringify({
        properties,
        total,
        page,
        totalPages: Math.ceil(total / limit),
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error fetching properties:", error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch properties" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  } finally {
    await prisma.$disconnect();
  }
}
