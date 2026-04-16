# Multi-Vendor Firewall Orchestrator

A production-grade, modular web application for centralized management of Cisco, Palo Alto, and Fortinet firewalls. Built based on the Final Year Project by Noor ul Ain & Habiba Noor (Preston University 2025).

## 🚀 Features

- **Centralized Dashboard**: Real-time health, traffic stats, and security alerts.
- **Multi-Vendor Support**: Native integration for Cisco ASA, Palo Alto PAN-OS, and Fortinet FortiGate.
- **Unified Policy Builder**: Vendor-agnostic rule creation with automatic translation to native syntax.
- **Interactive Topology**: Visual map of the network infrastructure.
- **Policy Optimizer**: Automated detection of redundant and shadowed rules.
- **Audit Reports**: Exportable PDF/CSV-ready compliance reports.
- **Role-Based Access**: Secure admin login with NextAuth.js.

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion.
- **Backend**: Next.js API Routes, Prisma ORM.
- **Database**: SQLite (Local development) / PostgreSQL (Production).
- **State Management**: Zustand.
- **Authentication**: NextAuth.js.

## 🚦 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd multi-vendor-firewall-orchestrator
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Initialize Database**:
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

5. **Run the development server**:
   ```bash
   npm run dev
   ```

### 🔐 Demo Credentials

- **Email**: `admin@firewall.com`
- **Password**: `password123`

## 📁 Folder Structure

- `/app`: Next.js pages and API routes.
- `/components`: Reusable UI components.
- `/lib`: Policy translation engine, store, and Prisma client.
- `/prisma`: Database schema and seed data.
- `/styles`: Global CSS and Tailwind configurations.

## 📄 License

This project was developed as part of a Final Year Project for Preston University.
