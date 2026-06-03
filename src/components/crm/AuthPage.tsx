
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, LayoutDashboard } from "lucide-react";

interface AuthPageProps {
  onLogin: (email: string, role: 'admin' | 'employee') => void;
}

export function AuthPage({ onLogin }: AuthPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent, role: 'admin' | 'employee') => {
    e.preventDefault();
    if (email && password) {
      onLogin(email, role);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="mb-8 flex items-center gap-3">
        <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
          <Building2 className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-foreground">EstateFlow <span className="text-primary">CRM</span></h1>
          <p className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-medium">Enterprise Management</p>
        </div>
      </div>

      <Card className="w-full max-w-[400px] border-none shadow-2xl bg-card">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl font-headline">Welcome Back</CardTitle>
          <CardDescription>Enter your credentials to access the portal</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="employee" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted/50">
              <TabsTrigger value="employee">Employee</TabsTrigger>
              <TabsTrigger value="admin">Administrator</TabsTrigger>
            </TabsList>
            
            <TabsContent value="employee">
              <form onSubmit={(e) => handleLogin(e, 'employee')} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="e-email">Employee Email</Label>
                  <Input 
                    id="e-email" 
                    type="email" 
                    placeholder="name@estateflow.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="e-password">Password</Label>
                  <Input 
                    id="e-password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full bg-primary h-11 text-lg">Login to Workspace</Button>
              </form>
            </TabsContent>

            <TabsContent value="admin">
              <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="a-email">Admin Username/Email</Label>
                  <Input 
                    id="a-email" 
                    type="email" 
                    placeholder="admin@estateflow.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="a-password">Master Password</Label>
                  <Input 
                    id="a-password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full bg-primary h-11 text-lg">Authorize Access</Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      <p className="mt-8 text-sm text-muted-foreground font-medium">
        EstateFlow CRM v2.5.0 • &copy; 2026
      </p>
    </div>
  );
}
