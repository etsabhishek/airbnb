import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const city = params.get("city")?.trim();
  const type = params.get("type")?.trim();
  const guests = Number(params.get("guests") ?? 1);
  const page = Math.max(1, Number(params.get("page") ?? 1));
  const pageSize = Math.min(24, Math.max(1, Number(params.get("limit") ?? 12)));

  if (!Number.isInteger(guests) || guests < 1 || !Number.isInteger(page) || !Number.isInteger(pageSize)) {
    return NextResponse.json({ error: "Invalid search parameters." }, { status: 400 });
  }

  try {
    const where = {
      status: "PUBLISHED" as const,
      maxGuests: { gte: guests },
      ...(city ? { city: { contains: city, mode: "insensitive" as const } } : {}),
      ...(type ? { propertyType: { equals: type, mode: "insensitive" as const } } : {}),
    };

    const [items, total] = await prisma.$transaction([
      prisma.property.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: { images: { orderBy: { sortOrder: "asc" }, take: 1 }, amenities: { include: { amenity: true } } },
      }),
      prisma.property.count({ where }),
    ]);

    return NextResponse.json({
      data: items,
      pagination: { page, pageSize, total, pages: Math.ceil(total / pageSize) },
    });
  } catch {
    return NextResponse.json({ error: "Property search is temporarily unavailable. Check database configuration." }, { status: 503 });
  }
}
