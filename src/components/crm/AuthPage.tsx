
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface AuthPageProps {
  onLogin: (email: string, role: 'admin' | 'employee') => void;
  onRegister: (data: { name: string; email: string; phone: string; role: 'employee' }) => void;
}

export function AuthPage({ onLogin, onRegister }: AuthPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const handleLogin = (e: React.FormEvent, role: 'admin' | 'employee') => {
    e.preventDefault();
    if (email && password) {
      onLogin(email, role);
    }
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('reg-name') as string,
      email: formData.get('reg-email') as string,
      phone: formData.get('reg-phone') as string,
      role: 'employee' as const,
    };
    onRegister(data);
    setIsRegisterOpen(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="mb-8 flex items-center gap-3">
        <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
          < Building2 className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight text-foreground">LeadTracker <span className="text-primary">CRM</span></h1>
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
                    placeholder="name@leadtracker.com" 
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
                <div className="space-y-4">
                  <Button type="submit" className="w-full bg-primary h-11 text-lg">Login to Workspace</Button>
                  
                  <div className="text-center">
                    <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
                      <DialogTrigger asChild>
                        <button type="button" className="text-sm text-primary hover:underline font-medium">
                          New employee? Register here
                        </button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-headline">Employee Registration</DialogTitle>
                          <DialogDescription>
                            Create your account to start tracking leads.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleRegister} className="space-y-4 pt-4">
                          <div className="space-y-2">
                            <Label htmlFor="reg-name">Full Name</Label>
                            <Input id="reg-name" name="reg-name" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="reg-phone">Phone Number</Label>
                            <Input id="reg-phone" name="reg-phone" placeholder="+91 98765 43210" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="reg-email">Email Address</Label>
                            <Input id="reg-email" name="reg-email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="reg-password">Password</Label>
                            <Input id="reg-password" name="reg-password" type="password" required />
                          </div>
                          <Button type="submit" className="w-full bg-primary h-11 text-lg">Create Account</Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="admin">
              <form onSubmit={(e) => handleLogin(e, 'admin')} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="a-email">Admin Username/Email</Label>
                  <Input 
                    id="a-email" 
                    type="email" 
                    placeholder="admin@leadtracker.com" 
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
        LeadTracker CRM v2.5.0 • &copy; 2026
      </p>
    </div>
  );
}
