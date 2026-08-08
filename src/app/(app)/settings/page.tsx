"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ThemeToggle } from "@/components/settings/theme-toggle";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSave = (section: string) => (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: `${section} updated` });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="invoicing">Invoicing</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <form onSubmit={handleSave("Profile")}>
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>Your personal details, shown on invoices you send.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="fullName">Full name</Label>
                  <Input id="fullName" defaultValue="Jordan Mills" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="jordan@freelancedesignco.com" className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="role">Role / title</Label>
                  <Input id="role" defaultValue="Founder, Designer" className="mt-1.5" />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save changes</Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        <TabsContent value="business">
          <form onSubmit={handleSave("Business information")}>
            <Card>
              <CardHeader>
                <CardTitle>Business information</CardTitle>
                <CardDescription>Appears on the header of every invoice you send.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="businessName">Business name</Label>
                  <Input id="businessName" defaultValue="Freelance Design Co." className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="address">Business address</Label>
                  <Input id="address" defaultValue="18 Rivington St, New York, NY 10002" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="taxId">Tax ID / EIN</Label>
                  <Input id="taxId" placeholder="XX-XXXXXXX" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="currency">Default currency</Label>
                  <Select defaultValue="usd">
                    <SelectTrigger id="currency" className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">USD — US Dollar</SelectItem>
                      <SelectItem value="eur">EUR — Euro</SelectItem>
                      <SelectItem value="gbp">GBP — British Pound</SelectItem>
                      <SelectItem value="ngn">NGN — Nigerian Naira</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save changes</Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        <TabsContent value="invoicing">
          <form onSubmit={handleSave("Invoice preferences")}>
            <Card>
              <CardHeader>
                <CardTitle>Invoice preferences</CardTitle>
                <CardDescription>Defaults applied to every new invoice you create.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="defaultTerms">Default payment terms</Label>
                  <Select defaultValue="14">
                    <SelectTrigger id="defaultTerms" className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Due on receipt</SelectItem>
                      <SelectItem value="7">Net 7</SelectItem>
                      <SelectItem value="14">Net 14</SelectItem>
                      <SelectItem value="30">Net 30</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="defaultTax">Default tax rate (%)</Label>
                  <Input id="defaultTax" type="number" min={0} step="0.01" defaultValue={0} className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="invoicePrefix">Invoice number prefix</Label>
                  <Input id="invoicePrefix" defaultValue="INV-" className="mt-1.5" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="defaultNotes">Default notes</Label>
                  <textarea
                    id="defaultNotes"
                    rows={3}
                    defaultValue="Thank you for your business."
                    className="mt-1.5 flex w-full rounded-md border border-input bg-card px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save changes</Button>
              </CardFooter>
            </Card>
          </form>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Choose how InvoiceFlow looks on this device.</CardDescription>
            </CardHeader>
            <CardContent>
              <Label className="mb-2 block">Theme</Label>
              <ThemeToggle />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
