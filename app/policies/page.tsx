"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Send, 
  Trash2, 
  Code, 
  Check, 
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { getTranslation } from "@/lib/policy-translator";

export default function PoliciesPage() {
  const [firewalls, setFirewalls] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [selectedFirewall, setSelectedFirewall] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTranslator, setShowTranslator] = useState(false);
  const [currentRule, setCurrentRule] = useState(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const fwRes = await fetch("/api/firewalls");
      const fwData = await fwRes.json();
      setFirewalls(fwData);
      
      const polRes = await fetch("/api/policies");
      const polData = await polRes.json();
      setPolicies(polData);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load data", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleTranslate = (rule: any) => {
    setCurrentRule(rule);
    setShowTranslator(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Policy Orchestrator</h2>
          <p className="text-muted-foreground">Unified rule management and vendor translation</p>
        </div>
        <div className="flex space-x-3">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-secondary text-foreground hover:bg-secondary/80 h-10 px-4 border">
                <RefreshCw className="mr-2 h-4 w-4" /> Sync All
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                <Plus className="mr-2 h-4 w-4" /> Create Global Rule
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="space-y-6">
            <div className="glass p-6 rounded-xl border">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Firewalls</h3>
                <div className="space-y-2">
                    <button 
                        onClick={() => setSelectedFirewall(null)}
                        className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${!selectedFirewall ? 'bg-primary/20 text-primary border border-primary/30' : 'hover:bg-secondary'}`}
                    >
                        All Devices
                    </button>
                    {firewalls.map((fw: any) => (
                        <button 
                            key={fw.id}
                            onClick={() => setSelectedFirewall(fw.id)}
                            className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${selectedFirewall === fw.id ? 'bg-primary/20 text-primary border border-primary/30' : 'hover:bg-secondary'}`}
                        >
                            {fw.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="glass p-6 rounded-xl border">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Optimization</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Redundant Rules</span>
                        <span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-500 border border-rose-500/20">4 detected</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Shadowed Rules</span>
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">2 detected</span>
                    </div>
                    <button className="w-full text-xs font-bold py-2 rounded-md bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors">
                        Run Analyzer
                    </button>
                </div>
            </div>
        </div>

        {/* Policy Table */}
        <div className="lg:col-span-3 space-y-4">
            <div className="glass rounded-xl border overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-secondary/50 border-b">
                            <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Device</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Source</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Destination</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Service</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Action</th>
                            <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y border-b">
                        {policies.filter((p: any) => !selectedFirewall || p.firewallId === selectedFirewall).map((policy: any) => (
                            <tr key={policy.id} className="hover:bg-primary/5 transition-colors group">
                                <td className="p-4">
                                    <div className="flex items-center">
                                        <div className={`w-2 h-2 rounded-full mr-2 ${policy.firewall.vendor === 'CISCO' ? 'bg-blue-500' : policy.firewall.vendor === 'FORTINET' ? 'bg-red-500' : 'bg-orange-500'}`} />
                                        <span className="text-sm font-medium">{policy.firewall.name}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-sm text-muted-foreground font-mono">{policy.source}</td>
                                <td className="p-4 text-sm text-muted-foreground font-mono">{policy.destination}</td>
                                <td className="p-4 text-sm text-muted-foreground font-mono">{policy.service}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${policy.action === 'allow' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border-rose-500/20'}`}>
                                        {policy.action}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button 
                                            onClick={() => handleTranslate(policy)}
                                            className="p-1.5 rounded hover:bg-primary/20 text-primary transition-colors" 
                                            title="Translate config"
                                        >
                                            <Code className="h-4 w-4" />
                                        </button>
                                        <button className="p-1.5 rounded hover:bg-secondary text-muted-foreground transition-colors">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {policies.length === 0 && !loading && (
                    <div className="p-12 text-center text-muted-foreground">
                        No policies found for the selected filter.
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Translator Modal */}
      {showTranslator && currentRule && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="glass w-full max-w-2xl rounded-2xl border shadow-2xl p-8 space-y-6 relative overflow-hidden">
                  <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                              <Code className="h-5 w-5 text-primary" />
                          </div>
                          <h3 className="text-xl font-bold">Configuration Translator</h3>
                      </div>
                      <button 
                        onClick={() => setShowTranslator(false)}
                        className="p-2 rounded-full hover:bg-secondary transition-colors"
                      >
                          <Plus className="h-5 w-5 rotate-45" />
                      </button>
                  </div>

                  <div className="grid grid-cols-2 gap-8 py-4">
                      <div className="space-y-4">
                          <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Global Intent</h4>
                          <div className="p-4 rounded-lg bg-background/50 border space-y-2 text-sm">
                              <div className="flex justify-between">
                                  <span className="text-muted-foreground">Source:</span>
                                  <span className="font-mono">{currentRule.source}</span>
                              </div>
                              <div className="flex justify-between">
                                  <span className="text-muted-foreground">Destination:</span>
                                  <span className="font-mono">{currentRule.destination}</span>
                              </div>
                              <div className="flex justify-between">
                                  <span className="text-muted-foreground">Service:</span>
                                  <span className="font-mono">{currentRule.service}</span>
                              </div>
                              <div className="flex justify-between">
                                  <span className="text-muted-foreground">Action:</span>
                                  <span className={`font-bold uppercase ${currentRule.action === 'allow' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                      {currentRule.action}
                                  </span>
                              </div>
                          </div>
                      </div>

                      <div className="space-y-4">
                          <h4 className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Native Syntax ({currentRule.firewall.vendor})</h4>
                          <div className="p-4 rounded-lg bg-black/50 border font-mono text-[10px] h-[120px] overflow-y-auto whitespace-pre-wrap leading-relaxed">
                              {getTranslation(currentRule.firewall.vendor, currentRule)}
                          </div>
                      </div>
                  </div>

                  <div className="flex space-x-3 justify-end pt-4 border-t">
                      <button 
                        onClick={() => setShowTranslator(false)}
                        className="px-6 py-2 rounded-md text-sm font-bold bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                          Cancel
                      </button>
                      <button className="px-6 py-2 rounded-md text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 flex items-center">
                          <Send className="mr-2 h-4 w-4" /> Push Configuration
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
}
