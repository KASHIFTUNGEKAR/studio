
"use client";

import { useState } from 'react';
import { useAuth, getMonthYearString } from '@/lib/firebase-client';
import { AuthPage } from '@/components/crm/AuthPage';
import { AdminView } from '@/components/crm/AdminView';
import { EmployeeView } from '@/components/crm/EmployeeView';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { user, loading, login, logout, register } = useAuth();
  const [selectedMonth, setSelectedMonth] = useState(getMonthYearString());

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <AuthPage onLogin={login} onRegister={register} />;
  }

  if (user.role === 'admin') {
    return (
      <AdminView 
        user={user} 
        selectedMonth={selectedMonth} 
        onMonthChange={setSelectedMonth}
        onLogout={logout}
      />
    );
  }

  return (
    <EmployeeView 
      user={user} 
      selectedMonth={selectedMonth} 
      onMonthChange={setSelectedMonth}
      onLogout={logout}
    />
  );
}
