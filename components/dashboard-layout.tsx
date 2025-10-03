"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  BarChart3,
  Bell,
  Calendar,
  ChevronDown,
  Database,
  DollarSign,
  Globe,
  HelpCircle,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Pin,
  Search,
  Settings,
  User,
  Users,
  Users2Icon,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import LangSelect from "./LangSelect";
import { useTranslation } from "react-i18next";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>("");
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const { t } = useTranslation("common");

  const modules = [
    {
      name: t("voter_database"),
      icon: Database,
      href: "/voter-database",
      notifications: 3,
    },
    {
      name: t("campaign_management"),
      icon: Users,
      href: "/campaign",
      notifications: 5,
    },
    {
      name: t("communications"),
      icon: MessageSquare,
      href: "/communications",
      notifications: 0,
    },
    {
      name: t("data_analytics"),
      icon: BarChart3,
      href: "/analytics",
      notifications: 2,
    },
    {
      name: t("digital_media"),
      icon: Globe,
      href: "/digital",
      notifications: 0,
    },
    {
      name: t("fundraising"),
      icon: DollarSign,
      href: "/fundraising",
      notifications: 1,
    },
    {
      name: t("ground_intelligence"),
      icon: MapPin,
      href: "/ground-intelligence",
      notifications: 0,
    },
  ];

  useEffect(() => {
    const authToken = localStorage.getItem("cpac_auth_token");
    const storedUserRole = localStorage.getItem("user_role");

    if (!authToken) {
      router.push("/");
    } else if (storedUserRole) {
      setUserRole(storedUserRole);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("cpac_auth_token");
    localStorage.removeItem("user_role");

    toast({
      title: t("logout_success"),
      description: t("logout_message"),
      duration: 3000,
    });

    router.push("/");
  };

  const isActiveLink = (href: string) => {
    if (href === "/voter-database") {
      return pathname === href || pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const getUserDisplayName = () => {
    switch (userRole) {
      case "sarpanch":
        return "Rajesh Kumar";
      case "mptc-zptc":
        return "Priya Sharma";
      case "mla":
        return "Vikram Singh";
      default:
        return "Jane Doe";
    }
  };

  const getUserRoleDisplay = () => {
    switch (userRole) {
      case "sarpanch":
        return t("role_sarpanch");
      case "mptc-zptc":
        return t("role_mptc");
      case "mla":
        return t("role_mla");
      default:
        return t("role_admin");
    }
  };

  const mapModules =
    userRole === "admin"
      ? [
          {
            name: t("voter_database"),
            icon: Database,
            href: "/voter-database",
            notifications: 3,
          },
          {
            name: t("mla"),
            icon: User,
            href: "/mla",
            notifications: 0,
          },
        ]
      : userRole === "mla"
      ? [
          {
            name: t("voter_database"),
            icon: Database,
            href: "/voter-database",
            notifications: 3,
          },
          {
            name: t("roles"),
            icon: Pin,
            href: "/roles",
            notifications: 0,
          },
          {
            name: t("users"),
            icon: Users2Icon,
            href: "/users",
            notifications: 0,
          },
          ...modules.slice(1),
        ]
      : modules;

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar for desktop */}
      <div
        className={cn(
          "hidden md:flex flex-col w-64 bg-card border-r transition-all duration-300 ease-in-out",
          !sidebarOpen && "md:w-20"
        )}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b">
          <Link href="/voter-database" className="flex items-center">
            {sidebarOpen ? (
              <div className="flex items-center justify-center h-12">
                <img
                  src="/logo_new.png"
                  alt="CPAC"
                  className="h-12 max-w-[140px] object-contain"
                />
              </div>
            ) : (
              <div className="flex items-center justify-center h-10 w-10">
                <div className="bg-[#E8500A] h-8 w-5 rounded-sm"></div>
              </div>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden md:flex"
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform",
                !sidebarOpen && "rotate-90"
              )}
            />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            {userRole !== "" &&
              mapModules.map((module) => (
                <Link
                  key={module.name}
                  href={module.href}
                  className={cn(
                    "flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors",
                    isActiveLink(module.href)
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  <module.icon
                    className={cn("h-5 w-5 mr-3", !sidebarOpen && "mr-0")}
                  />
                  {sidebarOpen && <span className="flex-1">{module.name}</span>}
                  {sidebarOpen && module.notifications > 0 && (
                    <Badge variant="secondary" className="ml-auto">
                      {module.notifications}
                    </Badge>
                  )}
                </Link>
              ))}
          </nav>
        </div>
        <div className="absolute bottom-16 mx-auto w-full px-4">
          <LangSelect />
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-background md:hidden transition-transform transform",
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b">
          <Link href="/voter-database" className="flex items-center">
            <div className="flex items-center justify-center h-12">
              <img
                src="/logo_new.png"
                alt="CPAC"
                className="h-12 max-w-[140px] object-contain"
              />
            </div>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="overflow-y-auto py-4">
          <nav className="space-y-1 px-2">
            {userRole !== "" &&
              mapModules.map((module) => (
                <Link
                  key={module.name}
                  href={module.href}
                  className={cn(
                    "flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-accent hover:text-accent-foreground transition-colors",
                    isActiveLink(module.href)
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <module.icon className="h-5 w-5 mr-3" />
                  <span className="flex-1">{module.name}</span>
                  {module.notifications > 0 && (
                    <Badge variant="secondary" className="ml-auto">
                      {module.notifications}
                    </Badge>
                  )}
                </Link>
              ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="bg-card border-b">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden mr-2"
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="relative w-full max-w-md">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder={t("search_placeholder")}
                  className="pl-8 w-full md:w-[300px] bg-background"
                />
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="icon">
                <Calendar className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-destructive"></span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder-user.png" alt="User" />
                      <AvatarFallback>
                        {getUserDisplayName()
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t("my_account")}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    {t("profile")}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    {t("settings")}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <HelpCircle className="mr-2 h-4 w-4" />
                    {t("help_support")}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    {t("logout")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto bg-muted/40 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
