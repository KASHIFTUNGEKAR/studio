
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ClientLead, LeadStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { 
  History, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  CreditCard,
  MessageSquare
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { summarizeLeadContext } from "@/ai/flows/lead-context-summary";
import { Skeleton } from "../ui/skeleton";

interface ClientTableProps {
  leads: ClientLead[];
  isAdmin?: boolean;
  onStatusUpdate: (id: string, status: LeadStatus) => void;
  onDelete: (id: string) => void;
}

export function ClientTable({ leads, isAdmin, onStatusUpdate, onDelete }: ClientTableProps) {
  const [summarizing, setSummarizing] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);

  const getStatusClass = (status: LeadStatus) => {
    switch (status) {
      case 'Revisit': return 'status-revisit';
      case 'Booking': return 'status-booking';
      case 'Sold': return 'status-sold';
      case 'Cancelled': return 'status-cancelled';
      default: return 'status-new';
    }
  };

  const handleAISummary = async (lead: ClientLead) => {
    setSummarizing(lead.id);
    setSummary(null);
    try {
      const result = await summarizeLeadContext({
        clientName: lead.clientName,
        remarks: lead.remarks,
        statusHistory: lead.statusHistory.map(h => `${h.date}: ${h.status}`)
      });
      setSummary(result.summary);
    } catch (e) {
      setSummary("Failed to generate summary. Please try again.");
    } finally {
      setSummarizing(null);
    }
  };

  return (
    <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow>
            <TableHead className="w-[100px]">Date</TableHead>
            {isAdmin && <TableHead>Employee</TableHead>}
            <TableHead>Client</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Requirement</TableHead>
            <TableHead>Budget</TableHead>
            <TableHead>Project</TableHead>
            <TableHead className="max-w-[200px]">Remarks</TableHead>
            <TableHead>Attended By</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.length === 0 ? (
            <TableRow>
              <TableCell colSpan={isAdmin ? 11 : 10} className="h-24 text-center text-muted-foreground">
                No leads found for this month.
              </TableCell>
            </TableRow>
          ) : (
            leads.map((lead) => (
              <TableRow key={lead.id} className={cn("transition-colors", getStatusClass(lead.status))}>
                <TableCell className="font-medium">{lead.visitDate}</TableCell>
                {isAdmin && <TableCell>{lead.createdByName}</TableCell>}
                <TableCell className="font-semibold">{lead.clientName}</TableCell>
                <TableCell>{lead.phone}</TableCell>
                <TableCell>{lead.requirement}</TableCell>
                <TableCell>{lead.budget}</TableCell>
                <TableCell>{lead.project}</TableCell>
                <TableCell className="max-w-[200px] truncate">
                  <div className="flex items-center gap-2">
                    <span title={lead.remarks}>{lead.remarks}</span>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleAISummary(lead)}>
                          <MessageSquare className="h-3 w-3 text-primary" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80">
                        <div className="space-y-2">
                          <h4 className="font-headline font-semibold text-primary">AI Interaction Summary</h4>
                          {summarizing === lead.id ? (
                            <div className="space-y-2">
                              <Skeleton className="h-4 w-full" />
                              <Skeleton className="h-4 w-[90%]" />
                              <Skeleton className="h-4 w-[80%]" />
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {summary || "Click to generate summary..."}
                            </p>
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {lead.attendedBy.map(name => (
                      <span key={name} className="px-1.5 py-0.5 bg-muted rounded text-[10px]">{name}</span>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <span className={cn(
                    "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    lead.status === 'New Lead' ? 'bg-secondary text-secondary-foreground' : 
                    lead.status === 'Revisit' ? 'bg-amber-500 text-white' :
                    lead.status === 'Booking' ? 'bg-sky-500 text-white' :
                    lead.status === 'Sold' ? 'bg-emerald-500 text-white' :
                    'bg-rose-500 text-white'
                  )}>
                    {lead.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    <StatusAction 
                      title="Revisit" 
                      color="amber" 
                      icon={<RefreshCw className="h-3.5 w-3.5" />} 
                      onClick={() => onStatusUpdate(lead.id, 'Revisit')}
                    />
                    <StatusAction 
                      title="Booking" 
                      color="sky" 
                      icon={<CreditCard className="h-3.5 w-3.5" />} 
                      onClick={() => onStatusUpdate(lead.id, 'Booking')}
                    />
                    <StatusAction 
                      title="Sold" 
                      color="emerald" 
                      icon={<CheckCircle2 className="h-3.5 w-3.5" />} 
                      onClick={() => onStatusUpdate(lead.id, 'Sold')}
                    />
                    <StatusAction 
                      title="Cancel" 
                      color="rose" 
                      icon={<XCircle className="h-3.5 w-3.5" />} 
                      onClick={() => onStatusUpdate(lead.id, 'Cancelled')}
                    />
                    
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-muted">
                          <History className="h-3.5 w-3.5" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-64 p-3">
                        <h4 className="font-semibold mb-2 text-xs uppercase text-muted-foreground">Status History</h4>
                        <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                          {lead.statusHistory.map((h, i) => (
                            <div key={i} className="flex gap-2 items-start border-l-2 border-primary/20 pl-3 pb-2">
                              <div className="flex flex-col">
                                <span className="text-[10px] text-muted-foreground">{h.date}</span>
                                <span className="text-xs font-medium">{h.status}</span>
                                <span className="text-[10px] italic">{h.note}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </PopoverContent>
                    </Popover>

                    {isAdmin && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete the client record for {lead.clientName}.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => onDelete(lead.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

function StatusAction({ title, color, icon, onClick }: { title: string, color: string, icon: React.ReactNode, onClick: () => void }) {
  const colors: Record<string, string> = {
    amber: 'hover:bg-amber-500 hover:text-white border-amber-500/50 text-amber-600',
    sky: 'hover:bg-sky-500 hover:text-white border-sky-500/50 text-sky-600',
    emerald: 'hover:bg-emerald-500 hover:text-white border-emerald-500/50 text-emerald-600',
    rose: 'hover:bg-rose-500 hover:text-white border-rose-500/50 text-rose-600',
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="icon" className={cn("h-8 w-8 transition-all", colors[color])}>
          {icon}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Update Status to {title}?</AlertDialogTitle>
          <AlertDialogDescription>
            This will change the status of this lead and update the history logs.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onClick} className={cn("text-white", `bg-${color}-600`)}>
            Confirm
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
