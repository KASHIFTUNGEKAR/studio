
"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { mockProjects, mockRequirements, mockBudgets, mockSources, mockEmployees } from '@/lib/firebase-client';
import { Badge } from '@/components/ui/badge';
import { UserProfile } from '@/lib/types';

interface AddClientModalProps {
  user: UserProfile;
  onAdd: (data: any) => void;
}

export function AddClientModal({ user, onAdd }: AddClientModalProps) {
  const [open, setOpen] = useState(false);
  const [attendedBy, setAttendedBy] = useState<string[]>(['Self']);

  const toggleAttended = (emp: string) => {
    setAttendedBy(prev => 
      prev.includes(emp) 
        ? prev.filter(e => e !== emp) 
        : [...prev, emp]
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      clientName: formData.get('name') as string,
      phone: formData.get('phone') as string,
      visitDate: formData.get('date') as string,
      requirement: formData.get('requirement') as string,
      budget: formData.get('budget') as string,
      source: formData.get('source') as string,
      project: formData.get('project') as string,
      remarks: formData.get('remarks') as string,
      attendedBy: attendedBy,
      status: 'New Lead',
      createdBy: user.uid,
      createdByName: user.name,
    };
    onAdd(data);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 font-medium">
          <Plus className="w-4 h-4 mr-2" /> Add Client
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Client Information</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Client Name</Label>
              <Input id="name" name="name" required placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" name="phone" required placeholder="+91 98765 43210" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Visit Date</Label>
              <Input id="date" name="date" type="date" required defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="requirement">Requirement</Label>
              <Select name="requirement" required>
                <SelectTrigger><SelectValue placeholder="Select Type" /></SelectTrigger>
                <SelectContent>
                  {mockRequirements.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Budget</Label>
              <Select name="budget" required>
                <SelectTrigger><SelectValue placeholder="Select Budget" /></SelectTrigger>
                <SelectContent>
                  {mockBudgets.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="source">Source</Label>
              <Select name="source" required>
                <SelectTrigger><SelectValue placeholder="Select Source" /></SelectTrigger>
                <SelectContent>
                  {mockSources.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="project">Project Name</Label>
            <Select name="project" required>
              <SelectTrigger><SelectValue placeholder="Select Project" /></SelectTrigger>
              <SelectContent>
                {mockProjects.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Attended By</Label>
            <div className="flex flex-wrap gap-2 p-2 border rounded-md">
              <Badge 
                variant={attendedBy.includes('Self') ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => toggleAttended('Self')}
              >
                Self
              </Badge>
              {mockEmployees.map(emp => (
                <Badge 
                  key={emp.id} 
                  variant={attendedBy.includes(emp.name) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleAttended(emp.name)}
                >
                  {emp.name}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="remarks">Remarks</Label>
            <Textarea id="remarks" name="remarks" placeholder="Enter historical notes or specific client requests..." rows={3} />
          </div>

          <Button type="submit" className="w-full bg-primary h-12 text-lg">
            Create Lead
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
