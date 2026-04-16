import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const firewallId = searchParams.get("firewallId");

  try {
    const policies = await prisma.policy.findMany({
      where: firewallId ? { firewallId } : {},
      orderBy: { order: "asc" },
      include: { firewall: true },
    });
    return NextResponse.json(policies);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch policies" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const policy = await prisma.policy.create({
      data: body,
    });
    return NextResponse.json(policy);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create policy" }, { status: 500 });
  }
}
