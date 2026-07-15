import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../lib/auth";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions as any);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const title = form.get("title") as string;
  const price = parseFloat(form.get("price") as string);
  const level = parseInt(form.get("level") as string);
  const server = (form.get("server") as string) || "Unknown";
  const rank = (form.get("rank") as string) || "Unknown";
  const elitePass = form.get("elitePass") === "on";
  const legendaryGunSkins = parseInt((form.get("legendaryGunSkins") as string) || "0");
  const evoGuns = parseInt((form.get("evoGuns") as string) || "0");
  const description = (form.get("description") as string) || "";
  const images = JSON.parse((form.get("images") as string) || "[]");

  const listing = await prisma.listing.create({
    data: {
      title,
      price,
      level,
      server,
      rank,
      elitePass,
      legendaryGunSkins,
      evoGuns,
      description,
      seller: { connect: { email: session.user.email } },
      images: { create: images.map((url: string, idx: number) => ({ url, order: idx })) },
      approved: false // admin must approve
    },
    include: { images: true }
  });

  return NextResponse.json(listing);
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q");
  const server = url.searchParams.get("server");
  const rank = url.searchParams.get("rank");
  const priceMin = url.searchParams.get("priceMin");
  const priceMax = url.searchParams.get("priceMax");
  const evoMin = url.searchParams.get("evoMin");

  const where: any = { approved: true };
  if (q) where.OR = [{ title: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }];
  if (server) where.server = server;
  if (rank) where.rank = rank;
  if (evoMin) where.evoGuns = { gte: parseInt(evoMin) };
  if (priceMin || priceMax) where.price = {};
  if (priceMin) where.price.gte = parseFloat(priceMin);
  if (priceMax) where.price.lte = parseFloat(priceMax);

  const listings = await prisma.listing.findMany({
    where,
    include: { images: true },
    orderBy: { isFeatured: "desc", createdAt: "desc" },
    take: 50
  });

  return NextResponse.json(listings);
}
