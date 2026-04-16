"use client";

import { FileText, Download, CheckCircle, Clock, Shield } from "lucide-react";

const reports = [
  { id: 1, name: "Weekly Security Compliance", date: "2026-04-10", status: "Generated", size: "1.2 MB" },
  { id: 2, name: "Multi-Vendor Policy Audit", date: "2026-04-12", status: "Generated", size: "2.4 MB" },
  { id: 3, name: "Threat Analysis Report", date: "2026-04-15", status: "Generated", size: "850 KB" },
  { id: 4, name: "Network Access Review", date: "2026-04-16", status: "Pending", size: "N/A" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Audit & Reports</h2>
          <p className="text-muted-foreground">Generate and export compliance reports for all vendors</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
           Generate New Audit
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-xl border border-blue-500/20">
              <div className="p-3 bg-blue-500/10 rounded-lg w-fit mb-4">
                  <Shield className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="text-lg font-bold">Policy Consistency</h3>
              <p className="text-3xl font-black mt-2">98.2%</p>
              <p className="text-xs text-muted-foreground mt-1">Across Cisco, PA, Fortinet</p>
          </div>
          <div className="glass p-6 rounded-xl border border-emerald-500/20">
              <div className="p-3 bg-emerald-500/10 rounded-lg w-fit mb-4">
                  <CheckCircle className="h-6 w-6 text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold">Rules Audited</h3>
              <p className="text-3xl font-black mt-2">1,248</p>
              <p className="text-xs text-muted-foreground mt-1">Validated last 24 hours</p>
          </div>
          <div className="glass p-6 rounded-xl border border-amber-500/20">
              <div className="p-3 bg-amber-500/10 rounded-lg w-fit mb-4">
                  <Clock className="h-6 w-6 text-amber-500" />
              </div>
              <h3 className="text-lg font-bold">Last Global Sync</h3>
              <p className="text-3xl font-black mt-2">42m ago</p>
              <p className="text-xs text-muted-foreground mt-1">Manual trigger by admin</p>
          </div>
      </div>

      <div className="glass rounded-xl border overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-secondary/50 border-b">
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Report Name</th>
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Date</th>
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Status</th>
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Size</th>
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {reports.map((report) => (
              <tr key={report.id} className="hover:bg-primary/5 transition-colors">
                <td className="p-4">
                  <div className="flex items-center">
                    <FileText className="h-4 w-4 mr-3 text-primary" />
                    <span className="text-sm font-medium">{report.name}</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-muted-foreground">{report.date}</td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${report.status === 'Generated' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                    {report.status}
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">{report.size}</td>
                <td className="p-4">
                  {report.status === 'Generated' && (
                    <button className="p-2 rounded hover:bg-primary/20 text-primary transition-colors">
                      <Download className="h-4 w-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
