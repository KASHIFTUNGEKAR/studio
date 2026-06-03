
"use client";

import { useEffect, useState } from 'react';
import { UserProfile, ClientLead } from './types';

// This is a placeholder for actual Firebase logic. 
// In a real app, you would initialize Firebase here.

export const mockEmployees = [
  { id: '1', name: 'Muhid' },
  { id: '2', name: 'Adnan' },
  { id: '3', name: 'Zaki' },
  { id: '4', name: 'Anshika' },
];

export const mockProjects = ['Keni City', 'Sairama', 'Dream Meadows', 'Riverside'];
export const mockRequirements = ['1BHK', '2BHK', '3BHK', 'Office', 'Plot'];
export const mockBudgets = ['25 Lac', '30 Lac', '45 Lac', '1 Cr', '2 Cr+'];
export const mockSources = ['Instagram', 'OLX', 'Reference', 'Walk-In', 'Facebook', 'Website'];

// Helper to format month
export const getMonthYearString = (date: Date = new Date()) => {
  return date.toLocaleString('default', { month: 'long', year: 'numeric' }).replace(' ', '-');
};

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate auth check
    const storedUser = localStorage.getItem('estateflow_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email: string, role: 'admin' | 'employee') => {
    const newUser: UserProfile = {
      uid: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0],
      email: email,
      role: role,
      createdAt: new Date()
    };
    setUser(newUser);
    localStorage.setItem('estateflow_user', JSON.stringify(newUser));
  };

  const register = (data: { name: string; email: string; phone: string; role: 'employee' }) => {
    const newUser: UserProfile = {
      uid: Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      role: data.role,
      createdAt: new Date()
    };
    setUser(newUser);
    localStorage.setItem('estateflow_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('estateflow_user');
  };

  return { user, loading, login, logout, register };
}

export function useClients(user: UserProfile | null, selectedMonth: string) {
  const [leads, setLeads] = useState<ClientLead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Simulate real-time fetch from Firestore
    const storedLeads = localStorage.getItem('estateflow_leads');
    let allLeads: ClientLead[] = storedLeads ? JSON.parse(storedLeads) : [];
    
    // Filter by month
    let filtered = allLeads.filter(l => l.month === selectedMonth);
    
    // If employee, filter by createdBy
    if (user.role === 'employee') {
      filtered = filtered.filter(l => l.createdBy === user.uid);
    }

    setLeads(filtered);
    setLoading(false);
  }, [user, selectedMonth]);

  const addLead = (leadData: Omit<ClientLead, 'id' | 'createdAt' | 'statusHistory' | 'month'>) => {
    const currentLeads = JSON.parse(localStorage.getItem('estateflow_leads') || '[]');
    const newLead: ClientLead = {
      ...leadData,
      id: Math.random().toString(36).substr(2, 9),
      month: selectedMonth,
      createdAt: new Date().toISOString(),
      statusHistory: [{
        date: new Date().toLocaleDateString(),
        status: leadData.status,
        note: 'Lead Added'
      }]
    };
    const updated = [...currentLeads, newLead];
    localStorage.setItem('estateflow_leads', JSON.stringify(updated));
    setLeads(prev => [...prev, newLead]);
  };

  const updateLeadStatus = (leadId: string, newStatus: ClientLead['status']) => {
    const currentLeads = JSON.parse(localStorage.getItem('estateflow_leads') || '[]');
    const updated = currentLeads.map((l: ClientLead) => {
      if (l.id === leadId) {
        return {
          ...l,
          status: newStatus,
          statusHistory: [
            ...l.statusHistory,
            {
              date: new Date().toLocaleDateString(),
              status: newStatus,
              note: `Status updated to ${newStatus}`
            }
          ]
        };
      }
      return l;
    });
    localStorage.setItem('estateflow_leads', JSON.stringify(updated));
    setLeads(prev => prev.map(l => l.id === leadId ? updated.find((u: ClientLead) => u.id === leadId) : l));
  };

  const deleteLead = (leadId: string) => {
    const currentLeads = JSON.parse(localStorage.getItem('estateflow_leads') || '[]');
    const updated = currentLeads.filter((l: ClientLead) => l.id !== leadId);
    localStorage.setItem('estateflow_leads', JSON.stringify(updated));
    setLeads(prev => prev.filter(l => l.id !== leadId));
  };

  return { leads, loading, addLead, updateLeadStatus, deleteLead };
}
