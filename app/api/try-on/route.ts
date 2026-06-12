// import { NextResponse } from "next/server";

// export const maxDuration = 120;

// const FASHN_RUN_URL = "https://api.fashn.ai/v1/run";
// const FASHN_STATUS_URL = "https://api.fashn.ai/v1/status";
// const MAX_POLL_ATTEMPTS = 60;
// const POLL_INTERVAL_MS = 2000;

// type FashnRunResponse = {
//   id?: string;
//   error?: string | null;
//   message?: string;
// };

// type FashnStatusResponse = {
//   id: string;
//   status: "starting" | "in_queue" | "processing" | "completed" | "failed";
//   output?: string[];
//   error?: { name?: string; message?: string } | string | null;
// };

// function getApiKey() {
//   const key = process.env.FASHN_API_KEY?.trim();
//   if (!key) return null;
//   return key;
// }

// async function pollPrediction(
//   predictionId: string,
//   apiKey: string,
// ): Promise<FashnStatusResponse> {
//   for (let attempt = 0; attempt < MAX_POLL_ATTEMPTS; attempt++) {
//     const response = await fetch(`${FASHN_STATUS_URL}/${predictionId}`, {
//       headers: {
//         Authorization: `Bearer ${apiKey}`,
//       },
//       cache: "no-store",
//     });

//     const data = (await response.json()) as FashnStatusResponse;

//     if (!response.ok) {
//       throw new Error(
//         typeof data.error === "object" && data.error?.message
//           ? data.error.message
//           : "Failed to check generation status",
//       );
//     }

//     if (data.status === "completed") {
//       return data;
//     }

//     if (data.status === "failed") {
//       const message =
//         typeof data.error === "object" && data.error?.message
//           ? data.error.message
//           : "AI generation failed";
//       throw new Error(message);
//     }

//     await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
//   }

//   throw new Error("Generation timed out. Please try again.");
// }

// export async function POST(req: Request) {
//   try {
//     const { personImage, clothImage } = await req.json();

//     if (!personImage || !clothImage) {
//       return NextResponse.json(
//         { success: false, message: "Missing images" },
//         { status: 400 },
//       );
//     }

//     const apiKey = getApiKey();
//     if (!apiKey) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "FASHN API key is not configured on the server",
//         },
//         { status: 500 },
//       );
//     }

//     const runResponse = await fetch(FASHN_RUN_URL, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${apiKey}`,
//       },
//       body: JSON.stringify({
//         model_name: "tryon-v1.6",
//         inputs: {
//           model_image: personImage,
//           garment_image: clothImage,
//         },
//       }),
//     });

//     const runData = (await runResponse.json()) as FashnRunResponse;

//     if (!runResponse.ok || runData.error) {
//       const isUnauthorized =
//         runResponse.status === 401 || runData.error === "UnauthorizedAccess";

//       return NextResponse.json(
//         {
//           success: false,
//           message: isUnauthorized
//             ? "Invalid FASHN API key. Create a new key at fashn.ai, update FASHN_API_KEY in .env, then restart the dev server."
//             : runData.message ||
//               (typeof runData.error === "string"
//                 ? runData.error
//                 : "Failed to start AI generation"),
//         },
//         { status: runResponse.status || 502 },
//       );
//     }

//     console.log("API KEY:😂😂", process.env.FASHN_API_KEY);

//     if (!runData.id) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "AI service did not return a prediction id",
//         },
//         { status: 502 },
//       );
//     }

//     const result = await pollPrediction(runData.id, apiKey);
//     const imageUrl = result.output?.[0];

//     if (!imageUrl) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "AI service completed without an image result",
//         },
//         { status: 502 },
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       imageUrl,
//     });
//   } catch (error) {
//     console.error("Try-on error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: error instanceof Error ? error.message : "Server error",
//       },
//       { status: 500 },
//     );
//   }
// }

///////////////////////////////////////////////////////////////////
// import { NextResponse } from "next/server";

// export const maxDuration = 120;

// function getApiKey() {
//   return process.env.REPLICATE_API_TOKEN?.trim() || null;
// }

// // 🔥 AUTO PROMPT BUILDER
// // eslint-disable-next-line @typescript-eslint/no-unused-vars
// function buildPrompt(personImage: string, clothImage: string) {
//   return `
// A hyper-realistic fashion photoshoot of the person in the first image wearing the outfit from the second image.

// - Keep the same face, body, and identity of the person in image 1
// - Transfer only the clothing style from image 2
// - High quality fabric details
// - Professional studio lighting
// - Fashion magazine style
// - Ultra realistic
// - 8k resolution
// - natural pose
// `.trim();
// }

// export async function POST(req: Request) {
//   try {
//     const { personImage, clothImage } = await req.json();

//     if (!personImage || !clothImage) {
//       return NextResponse.json(
//         { success: false, message: "Missing images" },
//         { status: 400 },
//       );
//     }

//     const apiKey = getApiKey();

//     if (!apiKey) {
//       return NextResponse.json(
//         { success: false, message: "Missing REPLICATE_API_TOKEN" },
//         { status: 500 },
//       );
//     }

//     // 🔥 generate prompt automatically
//     const prompt = buildPrompt(personImage, clothImage);

//     const runRes = await fetch("https://api.replicate.com/v1/predictions", {
//       method: "POST",
//       headers: {
//         Authorization: `Token ${apiKey}`,
//         "Content-Type": "application/json",
//         Prefer: "wait",
//       },
//       body: JSON.stringify({
//         version: "black-forest-labs/flux-2-pro",
//         input: {
//           prompt,
//           aspect_ratio: "1:1",
//           output_format: "jpg",
//         },
//       }),
//     });

//     const runData = await runRes.json();

//     if (!runRes.ok) {
//       return NextResponse.json(
//         { success: false, message: runData?.detail || "Failed" },
//         { status: 500 },
//       );
//     }

//     // 🔁 polling
//     let result = runData;

//     for (let i = 0; i < 60; i++) {
//       const statusRes = await fetch(
//         `https://api.replicate.com/v1/predictions/${runData.id}`,
//         {
//           headers: {
//             Authorization: `Token ${apiKey}`,
//           },
//         },
//       );

//       result = await statusRes.json();

//       if (result.status === "succeeded") break;

//       if (result.status === "failed") {
//         throw new Error(result.error || "Generation failed");
//       }

//       await new Promise((r) => setTimeout(r, 2000));
//     }

//     const imageUrl = result.output?.[0];

//     return NextResponse.json({
//       success: true,
//       imageUrl,
//     });
//   } catch (error) {
//     return NextResponse.json(
//       {
//         success: false,
//         message: error instanceof Error ? error.message : "Server error",
//       },
//       { status: 500 },
//     );
//   }
// }

//////////////////////////////////////////////////////////////////////////////

import { NextResponse } from "next/server";

export const maxDuration = 120;

function getApiKey() {
  const key = process.env.HUGGINGFACE_TOKEN?.trim();
  if (!key) return null;
  return key;
}

export async function POST(req: Request) {
  try {
    const { personImage, clothImage } = await req.json();

    if (!personImage || !clothImage) {
      return NextResponse.json(
        { success: false, message: "Missing images" },
        { status: 400 },
      );
    }

    const apiKey = getApiKey();
    if (!apiKey) {
      return NextResponse.json(
        { success: false, message: "HUGGINGFACE_TOKEN is not configured" },
        { status: 500 },
      );
    }

    const response = await fetch(
      "https://api-inference.huggingface.co/models/yisol/IDM-VTON",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: {
            person: personImage,
            garment: clothImage,
          },
        }),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json(
        { success: false, message: error?.error || "Failed to generate" },
        { status: response.status },
      );
    }

    // الرد يجي كـ binary image
    const imageBlob = await response.blob();
    const imageBuffer = await imageBlob.arrayBuffer();
    const base64 = Buffer.from(imageBuffer).toString("base64");
    const imageUrl = `data:image/png;base64,${base64}`;

    return NextResponse.json({ success: true, imageUrl });
  } catch (error) {
    console.error("Try-on error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Server error",
      },
      { status: 500 },
    );
  }
}
