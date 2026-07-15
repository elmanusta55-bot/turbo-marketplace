import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config(process.env.CLOUDINARY_URL || "");

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file") as unknown as File;
  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());

  const b64 = `data:${file.type};base64,${buffer.toString("base64")}`;
  try {
    const result: any = await cloudinary.uploader.upload(b64, { folder: "ff-marketplace", resource_type: "image", quality: "auto", fetch_format: "auto" });
    return NextResponse.json({ url: result.secure_url });
  } catch (e) {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
