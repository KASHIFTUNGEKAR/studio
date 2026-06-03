
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ClientLead } from "@/lib/types";
import { Users, RefreshCw, CreditCard, CheckCircle2, XCircle } from "lucide-react";

interface DashboardStatsProps {
  leads: ClientLead[];
}

export function DashboardStats({ leads }: DashboardStatsProps) {
  const stats = [
    { label: 'Total Leads', value: leads.length, icon: <Users className="h-4 w-4" />, color: 'text-primary' },
    { label: 'Revisits', value: leads.filter(l => l.status === 'Revisit').length, icon: <RefreshCw className="h-4 w-4" />, color: 'text-amber-500' },
    { label: 'Bookings', value: leads.filter(l => l.status === 'Booking').length, icon: <CreditCard className="h-4 w-4" />, color: 'text-sky-500' },
    { label: 'Sold', value: leads.filter(l => l.status === 'Sold').length, icon: <CheckCircle2 className="h-4 w-4" />, color: 'text-emerald-500' },
    { label: 'Cancelled', value: leads.filter(l => l.status === 'Cancelled').length, icon: <XCircle className="h-4 w-4" />, color: 'text-rose-500' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-none shadow-sm bg-card overflow-hidden">
          <CardContent className="p-4 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
            </div>
            <div className={`p-2 rounded-lg bg-muted/50 ${stat.color}`}>
              {stat.icon}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
