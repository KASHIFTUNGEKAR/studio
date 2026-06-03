
"use client";

import { UserProfile, LeadStatus } from '@/lib/types';
import { useClients } from '@/lib/firebase-client';
import { DashboardStats } from './DashboardStats';
import { MonthSelector } from './MonthSelector';
import { ClientTable } from './ClientTable';
import { AddClientModal } from './AddClientModal';
import { Button } from "@/components/ui/button";
import { Download, LogOut, LayoutDashboard, Building2 } from 'lucide-react';
import { exportLeadsToCSV } from '@/lib/export-utils';

interface EmployeeViewProps {
  user: UserProfile;
  selectedMonth: string;
  onMonthChange: (val: string) => void;
  onLogout: () => void;
}

export function EmployeeView({ user, selectedMonth, onMonthChange, onLogout }: EmployeeViewProps) {
  const { leads, addLead, updateLeadStatus, deleteLead } = useClients(user, selectedMonth);

  const handleExport = () => {
    const filename = `${user.name}_${selectedMonth}.csv`;
    exportLeadsToCSV(leads, filename);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="w-7 h-7 text-primary" />
            <h2 className="text-xl font-headline font-bold">Employee Portal</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-[10px] uppercase text-primary font-bold tracking-widest">Client Manager</p>
            </div>
            <Button variant="ghost" size="icon" onClick={onLogout} className="text-muted-foreground hover:text-destructive">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-foreground">Welcome, {user.name}</h1>
            <p className="text-muted-foreground">Manage your client interactions for {selectedMonth.replace('-', ' ')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MonthSelector value={selectedMonth} onChange={onMonthChange} />
            <Button onClick={handleExport} variant="outline" className="font-medium hover:bg-muted">
              <Download className="w-4 h-4 mr-2" /> Export My Excel
            </Button>
            <AddClientModal user={user} onAdd={addLead} />
          </div>
        </div>

        <DashboardStats leads={leads} />

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-headline font-semibold flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4 text-primary" />
              Recent Clients
            </h3>
            <span className="text-xs text-muted-foreground">{leads.length} records found</span>
          </div>
          
          <ClientTable 
            leads={leads} 
            onStatusUpdate={updateLeadStatus} 
            onDelete={deleteLead} 
          />
        </div>
      </main>
    </div>
  );
}
