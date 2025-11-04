import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

// You can type the request body if needed
interface RequestBody {
  type: "upscale" | "csv";
}

export async function POST(req: NextRequest) {
  try {
    const body: RequestBody = await req.json();
    console.log()

    // Determine URL based on type (both using UPSCALE_URL for now)
    let URL = null;
    if(body.type=== 'upscale'){
        URL = process.env.UPSCALE_URL;
    }else{
        URL = process.env.CSV_GEN_URL;
    }
    
    if (!URL) {
      return NextResponse.json(
        { success: false, message: "UPSCALE_URL not configured" },
        { status: 500 }
      );
    }

    const response = await axios.get(URL);

    // Check if status is 200
    if (response.status === 200) {
      return NextResponse.json({
        success: true,
        message:
          body.type === "upscale"
            ? "Image upscaling completed successfully!"
            : "CSV generated successfully!",
        data: response.data, // pass along the response if needed
      });
    } else {
      return NextResponse.json(
        { success: false, message: "Something went wrong" },
        { status: response.status }
      );
    }
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Unknown error",
        data: error?.response?.data || null,
      },
      { status: 500 }
    );
  }
}
