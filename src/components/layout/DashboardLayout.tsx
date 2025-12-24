import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { Bell, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSidebar } from "@/components/ui/sidebar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function AuthButtons() {
  const auth = useAuth();
  const navigate = useNavigate();

  if (auth.loading) return <div className="px-3 text-sm text-muted-foreground">Checking...</div>;
  if (!auth.user) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => navigate('/auth/login')}>Login</Button>
        <Button size="sm" onClick={() => navigate('/auth/register')}>Register</Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
    </div>
  );
}

function DashboardContent({ children }: DashboardLayoutProps) {
  const { isMobile } = useSidebar();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full">
      {/* Desktop Sidebar */}
      {!isMobile && <AppSidebar />}
      
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-14 md:h-16 items-center gap-2 md:gap-4 border-b border-border bg-background/95 px-3 md:px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          {/* Mobile Menu */}
          {isMobile ? (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2 h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-72">
                <AppSidebar />
              </SheetContent>
            </Sheet>
          ) : (
            <SidebarTrigger className="-ml-2 h-9 w-9" />
          )}
          
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 bg-background border border-input rounded-lg shadow-sm hover:border-primary/50 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:outline-none transition-all duration-200 text-xs md:text-sm"
            />
          </div>

          <div className="ml-auto flex items-center gap-1 md:gap-3">
            <Button variant="ghost" size="icon" className="h-9 w-9 md:h-10 md:w-10 relative">
              <Bell className="h-4 w-4 md:h-5 md:w-5" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
            </Button>
            
            <LanguageSwitcher />

            <AuthButtons />
          </div>
        </header>

        <main className="flex-1 overflow-auto p-3 sm:p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();
  const isAIResearchPage = location.pathname === "/ai-research";
  
  return (
    <SidebarProvider defaultOpen={!isAIResearchPage}>
      <DashboardContent>{children}</DashboardContent>
    </SidebarProvider>
  );
}
