
"use client";

import { useState, useMemo } from 'react';
import { UserProfile, LeadStatus } from '@/lib/types';
import { useClients, mockEmployees, mockProjects, mockSources } from '@/lib/firebase-client';
import { DashboardStats } from './DashboardStats';
import { MonthSelector } from './MonthSelector';
import { ClientTable } from './ClientTable';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search, Filter, LogOut, Building2 } from 'lucide-react';
import { exportLeadsToCSV } from '@/lib/export-utils';

interface AdminViewProps {
  user: UserProfile;
  selectedMonth: string;
  onMonthChange: (val: string) => void;
  onLogout: () => void;
}

export function AdminView({ user, selectedMonth, onMonthChange, onLogout }: AdminViewProps) {
  const { leads, updateLeadStatus, deleteLead } = useClients(user, selectedMonth);
  const [search, setSearch] = useState('');
  const [filterEmployee, setFilterEmployee] = useState('all');
  const [filterSource, setFilterSource] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterProject, setFilterProject] = useState('all');

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = lead.clientName.toLowerCase().includes(search.toLowerCase()) || 
                           lead.phone.includes(search);
      const matchesEmployee = filterEmployee === 'all' || lead.createdByName === filterEmployee;
      const matchesSource = filterSource === 'all' || lead.source === filterSource;
      const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
      const matchesProject = filterProject === 'all' || lead.project === filterProject;

      return matchesSearch && matchesEmployee && matchesSource && matchesStatus && matchesProject;
    });
  }, [leads, search, filterEmployee, filterSource, filterStatus, filterProject]);

  const handleExport = () => {
    const filename = `All_Employees_${selectedMonth}.csv`;
    exportLeadsToCSV(filteredLeads, filename);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Building2 className="w-7 h-7 text-primary" />
            <h2 className="text-xl font-headline font-bold">Admin Console</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-[10px] uppercase text-primary font-bold tracking-widest">Master Administrator</p>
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
            <h1 className="text-3xl font-headline font-bold text-foreground">Operational Overview</h1>
            <p className="text-muted-foreground">Monitor performance across all departments and employees</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MonthSelector value={selectedMonth} onChange={onMonthChange} />
            <Button onClick={handleExport} className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium">
              <Download className="w-4 h-4 mr-2" /> Master Export
            </Button>
          </div>
        </div>

        <DashboardStats leads={leads} />

        {/* Search & Filters */}
        <div className="bg-card p-4 rounded-xl border shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or phone..." 
                className="pl-10" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <FilterSelect value={filterEmployee} onChange={setFilterEmployee} placeholder="Employee" options={mockEmployees.map(e => e.name)} />
              <FilterSelect value={filterProject} onChange={setFilterProject} placeholder="Project" options={mockProjects} />
              <FilterSelect value={filterStatus} onChange={setFilterStatus} placeholder="Status" options={['New Lead', 'Revisit', 'Booking', 'Sold', 'Cancelled']} />
              <FilterSelect value={filterSource} onChange={setFilterSource} placeholder="Source" options={mockSources} />
            </div>
          </div>
        </div>

        <ClientTable 
          leads={filteredLeads} 
          isAdmin={true} 
          onStatusUpdate={updateLeadStatus} 
          onDelete={deleteLead} 
        />
      </main>
    </div>
  );
}

function FilterSelect({ value, onChange, placeholder, options }: { value: string, onChange: (v: string) => void, placeholder: string, options: string[] }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[140px] bg-muted/50 border-none">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All {placeholder}s</SelectItem>
        {options.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
