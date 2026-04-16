import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const firewalls = await prisma.firewall.findMany({
      include: {
        _count: {
          select: { policies: true }
        }
      }
    });
    return NextResponse.json(firewalls);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch firewalls" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const firewall = await prisma.firewall.create({
      data: body,
    });
    return NextResponse.json(firewall);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create firewall" }, { status: 500 });
  }
}
