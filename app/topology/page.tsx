"use client";

import { useState } from "react";
import { 
  Globe, 
  Shield, 
  Server, 
  Users, 
  Database,
  ArrowRight,
  Monitor,
  Lock,
  Network as NetworkIcon
} from "lucide-react";

export default function TopologyPage() {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Network Topology</h2>
          <p className="text-muted-foreground">Visual representation of your infrastructure as per report specifications</p>
        </div>
        <div className="px-4 py-2 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20 text-xs font-bold animate-pulse">
            LIVE MONITORING ACTIVE
        </div>
      </div>

      <div className="glass rounded-2xl border p-12 min-h-[600px] flex flex-col items-center justify-center relative overflow-hidden">
        {/* Connection Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
            <line x1="50%" y1="100" x2="50%" y2="200" stroke="currentColor" strokeWidth="2" className="text-primary/30" strokeDasharray="5,5" />
            <line x1="50%" y1="260" x2="50%" y2="340" stroke="currentColor" strokeWidth="2" className="text-primary/30" />
            
            {/* Core to branches */}
            <line x1="50%" y1="400" x2="25%" y2="500" stroke="currentColor" strokeWidth="2" className="text-primary/30" />
            <line x1="50%" y1="400" x2="75%" y2="500" stroke="currentColor" strokeWidth="2" className="text-primary/30" />
        </svg>

        {/* Level 1: Internet */}
        <div className="relative z-10 flex flex-col items-center mb-16">
            <div className="p-4 bg-background border rounded-xl shadow-lg group hover:border-primary transition-all">
                <Globe className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            <span className="mt-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">Internet</span>
        </div>

        {/* Level 2: Perimeter Firewall (Cisco) */}
        <div className="relative z-10 flex flex-col items-center mb-16">
            <div className="p-5 bg-blue-500/10 border border-blue-500/30 rounded-2xl shadow-xl group hover:scale-110 transition-all cursor-pointer">
                <Shield className="h-12 w-12 text-blue-500" />
                <div className="absolute -right-2 -top-2 bg-emerald-500 h-4 w-4 rounded-full border-2 border-background"></div>
            </div>
            <span className="mt-2 text-sm font-bold">Perimeter Firewall (Cisco ASA)</span>
            <span className="text-[10px] text-muted-foreground">192.168.1.1</span>
        </div>

        {/* Level 3: Core Router */}
        <div className="relative z-10 flex flex-col items-center mb-16">
            <div className="p-6 bg-background border-2 rounded-full shadow-2xl group hover:border-primary transition-all">
                <NetworkIcon className="h-14 w-14 text-primary" />
            </div>
            <span className="mt-2 text-sm font-bold">Core Distribution Switch</span>
        </div>

        {/* Level 4: Segments */}
        <div className="relative z-10 flex w-full max-w-4xl justify-around">
            {/* Branch 1: Data Center */}
            <div className="flex flex-col items-center">
                <div className="p-5 bg-orange-500/10 border border-orange-500/30 rounded-2xl shadow-xl group hover:scale-110 transition-all cursor-pointer">
                    <Lock className="h-10 w-10 text-orange-500" />
                </div>
                <span className="mt-2 text-sm font-bold">Data Center (Palo Alto)</span>
                
                <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="p-3 glass border rounded-lg flex flex-col items-center">
                        <Database className="h-5 w-5 text-muted-foreground" />
                        <span className="text-[10px] mt-1 uppercase font-bold text-muted-foreground">Servers</span>
                    </div>
                    <div className="p-3 glass border rounded-lg flex flex-col items-center">
                        <Server className="h-5 w-5 text-muted-foreground" />
                        <span className="text-[10px] mt-1 uppercase font-bold text-muted-foreground">Storage</span>
                    </div>
                </div>
            </div>

            {/* Branch 2: User Firewalls */}
            <div className="flex flex-col items-center">
                <div className="p-5 bg-red-500/10 border border-red-500/30 rounded-2xl shadow-xl group hover:scale-110 transition-all cursor-pointer">
                    <Shield className="h-10 w-10 text-red-500" />
                </div>
                <span className="mt-2 text-sm font-bold">User Firewalls (FortiGate)</span>

                <div className="mt-8 grid grid-cols-2 gap-4">
                    <div className="p-3 glass border rounded-lg flex flex-col items-center">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <span className="text-[10px] mt-1 uppercase font-bold text-muted-foreground">HR Dept</span>
                    </div>
                    <div className="p-3 glass border rounded-lg flex flex-col items-center">
                        <Monitor className="h-5 w-5 text-muted-foreground" />
                        <span className="text-[10px] mt-1 uppercase font-bold text-muted-foreground">IT Ops</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-8 right-8 glass p-4 rounded-xl border text-xs space-y-2">
            <p className="font-bold uppercase tracking-widest text-muted-foreground mb-2">Legend</p>
            <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span>Cisco Appliance</span>
            </div>
            <div className="flex items-center">
                <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                <span>Palo Alto Appliance</span>
            </div>
            <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                <span>Fortinet Appliance</span>
            </div>
        </div>
      </div>
    </div>
  );
}
