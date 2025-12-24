import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  BarChart3,
  MessageSquare,
  Settings,
  HelpCircle,
  GraduationCap,
  LogOut,
  Sparkles,
  HelpingHand,
  Gamepad2,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useNavigate } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const mainNavItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Students", url: "/students", icon: Users },
  { title: "AI Research", url: "/ai-research", icon: Sparkles, isHighlighted: true },
  { title: "Lessons", url: "/lessons", icon: BookOpen },
  { title: "Assignments", url: "/assignments", icon: FileText },
];

const secondaryNavItems = [
  { title: "Questions Bank", url: "/questions-bank", icon: HelpingHand },
  { title: "Practice", url: "/practice", icon: Gamepad2 },
];

export function AppSidebar() {
  const { state, isMobile } = useSidebar();
  const isCollapsed = state === "collapsed" && !isMobile;
  const navigate = useNavigate();

  return (
    <Sidebar 
      collapsible={isMobile ? "none" : "icon"} 
      className="border-r border-sidebar-border"
    >
      <SidebarHeader className={`${isCollapsed ? 'p-2' : 'p-4'} transition-all`}>
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
          <div className={`flex items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md transition-all ${isCollapsed ? 'h-8 w-8' : 'h-10 w-10'}`}>
            <GraduationCap className={`transition-all ${isCollapsed ? 'h-4 w-4' : 'h-6 w-6'}`} />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-foreground">TeachAssist</span>
              <span className="text-xs text-muted-foreground">English Platform</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="flex-1 overflow-y-auto">
        <SidebarGroup>
          {!isCollapsed && (
            <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
              Main Menu
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    {(item as any).isHighlighted ? (
                      <NavLink
                        to={item.url}
                        end={item.url === "/"}
                        className={`group relative flex items-center rounded-lg text-primary font-medium transition-all duration-200 hover:bg-primary/10 bg-gradient-to-r from-primary/5 to-transparent border border-primary/20 hover:border-primary/40 ${isCollapsed ? 'justify-center p-2' : 'gap-3 px-3 py-2'}`}
                        activeClassName="bg-primary/15 border-primary/50"
                      >
                        <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/10 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <item.icon className={`text-primary animate-pulse ${isCollapsed ? 'h-5 w-5' : 'h-5 w-5'}`} />
                        {!isCollapsed && (
                          <span className="relative flex items-center gap-2">
                            {item.title}
                            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-primary animate-ping" />
                          </span>
                        )}
                      </NavLink>
                    ) : (
                      <NavLink
                        to={item.url}
                        end={item.url === "/"}
                        className={`flex items-center rounded-lg text-muted-foreground transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${isCollapsed ? 'justify-center p-2' : 'gap-3 px-3 py-2'}`}
                        activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      >
                        <item.icon className="h-5 w-5" />
                        {!isCollapsed && <span>{item.title}</span>}
                      </NavLink>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="mx-4 my-2" />

        <SidebarGroup>
          {!isCollapsed && (
            <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground">
              Support
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>
              {secondaryNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <NavLink
                      to={item.url}
                      className={`flex items-center rounded-lg text-muted-foreground transition-all duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground ${isCollapsed ? 'justify-center p-2' : 'gap-3 px-3 py-2'}`}
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className={`${isCollapsed ? 'p-2' : 'p-4'} transition-all`}>
        <div 
          onClick={() => navigate('/profile')}
          className={`flex items-center rounded-xl bg-sidebar-accent transition-all cursor-pointer hover:bg-sidebar-accent/80 ${isCollapsed ? 'justify-center p-2' : 'gap-3 p-3'}`}
        >
          <Avatar className={`ring-2 ring-background transition-all ${isCollapsed ? 'h-7 w-7' : 'h-9 w-9'}`}>
            <AvatarImage src="" />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
              JD
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">Jane Doe</p>
                <p className="text-xs text-muted-foreground truncate">English Teacher</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); }}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
