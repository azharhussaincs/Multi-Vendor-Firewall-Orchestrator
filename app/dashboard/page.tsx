"use client";

import { useEffect, useState } from "react";
import { 
  Activity, 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";

const data = [
  { time: "09:00", traffic: 400, threats: 24 },
  { time: "10:00", traffic: 300, threats: 13 },
  { time: "11:00", traffic: 500, threats: 45 },
  { time: "12:00", traffic: 800, threats: 32 },
  { time: "13:00", traffic: 600, threats: 15 },
  { time: "14:00", traffic: 700, threats: 28 },
  { time: "15:00", traffic: 900, threats: 50 },
];

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Network Overview</h2>
          <p className="text-muted-foreground">Real-time status across all firewalls</p>
        </div>
        <div className="flex items-center space-x-2">
           <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
             <Plus className="mr-2 h-4 w-4" /> Add Firewall
           </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
            title="Total Firewalls" 
            value="3" 
            icon={<Shield className="h-4 w-4 text-blue-500" />} 
            description="Cisco, Palo Alto, Fortinet"
            trend="+0% from last month"
        />
        <StatCard 
            title="Active Policies" 
            value="128" 
            icon={<ShieldCheck className="h-4 w-4 text-emerald-500" />} 
            description="Across all vendors"
            trend="+12 since yesterday"
        />
        <StatCard 
            title="Threats Blocked" 
            value="1,429" 
            icon={<ShieldAlert className="h-4 w-4 text-rose-500" />} 
            description="Last 24 hours"
            trend="+18% increase"
            trendDown={false}
        />
        <StatCard 
            title="Avg Latency" 
            value="14ms" 
            icon={<Zap className="h-4 w-4 text-amber-500" />} 
            description="Across network core"
            trend="-2ms from average"
            trendDown={true}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 glass rounded-xl border p-6">
            <h3 className="text-lg font-semibold mb-4">Network Traffic (Mbps)</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
                        <YAxis stroke="#64748b" fontSize={12} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b' }}
                            itemStyle={{ color: '#3b82f6' }}
                        />
                        <Area type="monotone" dataKey="traffic" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTraffic)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        <div className="col-span-3 glass rounded-xl border p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Alerts</h3>
            <div className="space-y-4">
                <AlertItem 
                    type="critical" 
                    title="Unauthorized SSH Attempt" 
                    device="Cisco-ASA-01" 
                    time="2m ago" 
                />
                <AlertItem 
                    type="warning" 
                    title="Policy Change Detected" 
                    device="FortiGate-Core" 
                    time="15m ago" 
                />
                <AlertItem 
                    type="info" 
                    title="Backup Successful" 
                    device="PA-Networks-Edge" 
                    time="1h ago" 
                />
                 <AlertItem 
                    type="critical" 
                    title="High CPU Usage" 
                    device="Cisco-ASA-01" 
                    time="2h ago" 
                />
            </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, description, trend, trendDown = false }: any) {
    return (
        <div className="glass rounded-xl border p-6 hover:border-primary/50 transition-all duration-300">
            <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <div className="p-2 bg-background/50 rounded-lg border">
                    {icon}
                </div>
            </div>
            <div>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground mt-1">{description}</p>
                <div className={cn("flex items-center text-xs mt-2", trendDown ? "text-emerald-500" : "text-rose-500")}>
                    {trendDown ? <ArrowDownRight className="h-3 w-3 mr-1" /> : <ArrowUpRight className="h-3 w-3 mr-1" />}
                    {trend}
                </div>
            </div>
        </div>
    )
}

function AlertItem({ type, title, device, time }: any) {
    const colors = {
        critical: "text-rose-500 bg-rose-500/10 border-rose-500/20",
        warning: "text-amber-500 bg-amber-500/10 border-amber-500/20",
        info: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    };
    
    return (
        <div className="flex items-center justify-between p-3 rounded-lg border bg-background/30">
            <div className="flex items-center space-x-3">
                <div className={cn("w-2 h-2 rounded-full", type === 'critical' ? 'bg-rose-500' : type === 'warning' ? 'bg-amber-500' : 'bg-blue-500')} />
                <div>
                    <p className="text-sm font-medium leading-none">{title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{device}</p>
                </div>
            </div>
            <span className="text-xs text-muted-foreground">{time}</span>
        </div>
    )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}
