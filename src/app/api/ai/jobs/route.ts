import { NextResponse } from "next/server";
import { z } from "zod";
import "@/lib/env"; // Trigger env validation on load
import { db } from "@/lib/firebase";
import { sanitizeString } from "@/lib/utils/sanitize";

export const dynamic = "force-dynamic";

// Schema for AI job validation
const jobSchema = z.object({
  userId: z.string().max(100).optional(),
  modelName: z.string().min(1, "Model name is required").max(100),
  payload: z.record(z.any(), { message: "Payload must be a valid JSON object" }),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 1. Zod payload validation
    const result = jobSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { userId, modelName, payload } = result.data;

    // 2. Sanitize string tags
    const sanitizedModelName = sanitizeString(modelName);
    const sanitizedUserId = userId ? sanitizeString(userId) : null;

    // 3. Store AI Job into Firestore collection
    const jobDoc = await db.collection("ai_jobs").add({
      userId: sanitizedUserId,
      modelName: sanitizedModelName,
      status: "pending",
      payload: payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    // 4. Trigger Asynchronous Compute (FastAPI, Modal, or Serverless Webhook)
    // External ML workers can listen to Firestore collections in real-time or poll:
    // db.collection('ai_jobs').where('status', '==', 'pending').onSnapshot(...)
    //
    // Once finished, the python worker updates the doc with final status & results:
    // db.collection('ai_jobs').doc(jobId).update({ status: 'completed', responseData: result })

    return NextResponse.json({
      success: true,
      data: {
        jobId: jobDoc.id,
        status: "pending",
        modelName: sanitizedModelName,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error("[AI_JOBS_API_ERROR]", error);
    return NextResponse.json(
      { error: "Internal Server Error. Please try again later." },
      { status: 500 }
    );
  }
}
