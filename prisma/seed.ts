import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create Admin User
  const hashedPassword = await bcrypt.hash("password123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@firewall.com" },
    update: {},
    create: {
      email: "admin@firewall.com",
      name: "Super Admin",
      password: hashedPassword,
      role: "admin",
    },
  });

  console.log("Admin user created");

  // Create Firewalls
  const fw1 = await prisma.firewall.create({
    data: {
      name: "Cisco-Perimeter-ASA",
      vendor: "CISCO",
      ipAddress: "192.168.1.1",
      status: "online",
      version: "9.18(3)",
      location: "Edge Rack A1",
    },
  });

  const fw2 = await prisma.firewall.create({
    data: {
      name: "PA-DataCenter-7050",
      vendor: "PALO_ALTO",
      ipAddress: "10.0.50.1",
      status: "online",
      version: "11.0.2",
      location: "DC Core Rack B4",
    },
  });

  const fw3 = await prisma.firewall.create({
    data: {
      name: "FortiGate-UserAccess",
      vendor: "FORTINET",
      ipAddress: "172.16.10.1",
      status: "online",
      version: "7.4.1",
      location: "Office IDF 2",
    },
  });

  console.log("Firewalls created");

  // Create Policies
  await prisma.policy.createMany({
    data: [
      {
        name: "Allow-Web-Inbound",
        source: "0.0.0.0/0",
        destination: "10.0.50.10",
        service: "80, 443",
        action: "allow",
        order: 10,
        firewallId: fw1.id,
      },
      {
        name: "Block-SSH-External",
        source: "0.0.0.0/0",
        destination: "any",
        service: "22",
        action: "deny",
        order: 20,
        firewallId: fw1.id,
      },
      {
        name: "DC-Interconnect",
        source: "10.0.50.0/24",
        destination: "10.0.60.0/24",
        service: "any",
        action: "allow",
        order: 10,
        firewallId: fw2.id,
      },
      {
        name: "Guest-Isolation",
        source: "172.16.20.0/24",
        destination: "10.0.0.0/8",
        service: "any",
        action: "deny",
        order: 100,
        firewallId: fw3.id,
      },
    ],
  });

  console.log("Policies seeded");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
