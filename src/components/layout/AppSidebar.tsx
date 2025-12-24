import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  GraduationCap,
  Sparkles,
  HelpingHand,
  Gamepad2,
  MoreHorizontal,
  LogOut,
  User,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthProvider";
import { useLanguage } from "@/lib/LanguageProvider";
import { getProfilePictureUrl } from "@/lib/profile";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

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
  const auth = useAuth();
  const { t } = useLanguage();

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
              <span className="font-bold text-foreground">Ustadia</span>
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
          className={`flex items-center rounded-xl bg-sidebar-accent transition-all ${isCollapsed ? 'justify-center p-2' : 'gap-3 p-3'}`}
        >
          <Avatar className={`ring-2 ring-background transition-all ${isCollapsed ? 'h-7 w-7' : 'h-9 w-9'}`}>
            <AvatarImage src={auth.user?.profilePicture ? getProfilePictureUrl(auth.user.profilePicture) : ""} />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
              {auth.user?.firstName?.[0]}{auth.user?.lastName?.[0] || 'U'}
            </AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{(auth.user && `${auth.user.firstName} ${auth.user.lastName}`) || 'Signed out'}</p>
                <p className="text-xs text-muted-foreground truncate">{(auth.user && auth.user.roles?.[0]) || 'Guest'}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    <User className="mr-2 h-4 w-4" />
                    {t("common.profile")}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={() => {
                      auth.logout();
                      navigate('/auth/login');
                    }}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    {t("common.logout")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
