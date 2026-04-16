"use client";

import { useEffect, useState } from "react";
import { Shield, Plus, MoreVertical, Server, Globe, Activity, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

export default function FirewallsPage() {
  const [firewalls, setFirewalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchFirewalls();
  }, []);

  const fetchFirewalls = async () => {
    try {
      const res = await fetch("/api/firewalls");
      const data = await res.json();
      setFirewalls(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load firewalls",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Firewall Inventory</h2>
          <p className="text-muted-foreground">Manage your multi-vendor security appliances</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
          <Plus className="mr-2 h-4 w-4" /> Register New Firewall
        </button>
      </div>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 glass rounded-xl border animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {firewalls.map((fw: any) => (
            <FirewallCard key={fw.id} firewall={fw} />
          ))}
          {firewalls.length === 0 && (
              <div className="col-span-full py-12 text-center glass rounded-xl border border-dashed">
                  <Shield className="mx-auto h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                  <h3 className="text-lg font-medium">No firewalls found</h3>
                  <p className="text-muted-foreground">Add your first firewall to get started</p>
              </div>
          )}
        </div>
      )}
    </div>
  );
}

function FirewallCard({ firewall }: { firewall: any }) {
  const vendorColors: any = {
    CISCO: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    PALO_ALTO: "text-orange-500 bg-orange-500/10 border-orange-500/20",
    FORTINET: "text-red-500 bg-red-500/10 border-red-500/20",
  };

  return (
    <div className="glass rounded-xl border p-6 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${vendorColors[firewall.vendor] || "text-gray-500"}`}>
          {firewall.vendor}
        </div>
        <button className="text-muted-foreground hover:text-white transition-colors">
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-1 mb-6">
        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{firewall.name}</h3>
        <div className="flex items-center text-sm text-muted-foreground">
          <Globe className="h-3 w-3 mr-2" />
          {firewall.ipAddress}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
        <div className="space-y-1">
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Status</p>
          <div className="flex items-center text-xs text-emerald-500">
            <CheckCircle2 className="h-3 w-3 mr-1" />
            {firewall.status}
          </div>
        </div>
        <div className="space-y-1 text-right">
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Policies</p>
          <p className="text-sm font-bold">{firewall._count?.policies || 0}</p>
        </div>
      </div>

      <div className="mt-6 flex space-x-2">
         <button className="flex-1 text-xs font-bold py-2 rounded-md bg-secondary text-foreground hover:bg-secondary/80 transition-colors border">
           Configure
         </button>
         <button className="flex-1 text-xs font-bold py-2 rounded-md bg-background text-muted-foreground hover:text-foreground transition-colors border">
           Logs
         </button>
      </div>
    </div>
  );
}
