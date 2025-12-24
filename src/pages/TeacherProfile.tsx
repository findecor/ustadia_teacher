import { useEffect, useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  BookOpen,
  Users,
  Clock,
  Edit,
  Star,
  TrendingUp,
  FileText,
  GraduationCap,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/lib/LanguageProvider";
import { getUserProfile, updateUserProfile, uploadFile, getProfilePictureUrl } from "@/lib/profile";
import type { UserProfile } from "@/lib/profile";
import { EditProfileDialog } from "@/components/profile/EditProfileDialog";
import { ProfileSkeleton } from "@/components/profile/ProfileSkeleton";

const teacherData = {
  name: "Jane Doe",
  email: "jane.doe@teachassist.com",
  phone: "+1 (555) 123-4567",
  location: "New York, NY",
  role: "Senior English Teacher",
  department: "Language Arts",
  joinDate: "September 2019",
  bio: "Passionate English teacher with over 10 years of experience in language education. Specialized in creative writing, literature analysis, and ESL instruction. Committed to fostering a love of learning in every student.",
  avatar: "",
  certifications: [
    "TESOL Certified",
    "Cambridge CELTA",
    "MA in English Literature",
    "Advanced ESL Methodology",
  ],
  skills: [
    { name: "Grammar Instruction", level: 95 },
    { name: "Creative Writing", level: 90 },
    { name: "Literature Analysis", level: 88 },
    { name: "ESL Teaching", level: 92 },
    { name: "Public Speaking", level: 85 },
  ],
};

const stats = {
  totalStudents: 156,
  activeCourses: 8,
  lessonsCreated: 342,
  avgRating: 4.8,
  hoursTeaching: 1240,
  completionRate: 94,
};

const activityData = [
  { month: "Jan", lessons: 28, students: 120 },
  { month: "Feb", lessons: 32, students: 128 },
  { month: "Mar", lessons: 35, students: 135 },
  { month: "Apr", lessons: 30, students: 142 },
  { month: "May", lessons: 38, students: 148 },
  { month: "Jun", lessons: 42, students: 156 },
];

const courseDistribution = [
  { name: "Grammar", value: 35, color: "hsl(var(--primary))" },
  { name: "Writing", value: 25, color: "hsl(var(--chart-2))" },
  { name: "Speaking", value: 20, color: "hsl(var(--chart-3))" },
  { name: "Reading", value: 20, color: "hsl(var(--chart-4))" },
];

const recentActivities = [
  { action: "Created new lesson", target: "Advanced Grammar Unit 5", time: "2 hours ago", icon: BookOpen },
  { action: "Graded assignment", target: "Essay Writing - Batch 3A", time: "4 hours ago", icon: FileText },
  { action: "Added new student", target: "Michael Brown", time: "Yesterday", icon: Users },
  { action: "Updated course", target: "Business English", time: "2 days ago", icon: Edit },
  { action: "Received review", target: "5-star rating from student", time: "3 days ago", icon: Star },
];

const TeacherProfile = () => {
  const { t } = useLanguage();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Load profile on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getUserProfile();
        setProfile(data);
      } catch (error) {
        toast.error(t("profile.loadError"));
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, [t]);

  // Reload profile when edit dialog closes (to refresh profile picture)
  useEffect(() => {
    if (!isEditOpen && profile) {
      const loadProfile = async () => {
        try {
          const data = await getUserProfile();
          setProfile(data);
        } catch (error) {
          console.error(error);
        }
      };
      loadProfile();
    }
  }, [isEditOpen]);

  const handleUploadImage = async (file: File): Promise<{ url: string; id: string }> => {
    setIsUploading(true);
    try {
      const uploadResponse = await uploadFile(file);
      const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";
      const fullUrl = `${API_BASE}${uploadResponse.url}`;
      return { url: fullUrl, id: uploadResponse.id };
    } catch (error) {
      toast.error(t("profile.uploadError"));
      throw error;
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProfile = async (data: {
    firstName: string;
    lastName: string;
    profilePictureId?: string;
  }): Promise<void> => {
    setIsSaving(true);
    try {
      const updatedProfile = await updateUserProfile({
        firstName: data.firstName,
        lastName: data.lastName,
        profilePictureId: data.profilePictureId,
      });
      setProfile(updatedProfile);
      toast.success(t("profile.updated"));
    } catch (error) {
      toast.error(t("profile.updateError"));
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <ProfileSkeleton />
      </DashboardLayout>
    );
  }

  if (!profile) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <p className="text-muted-foreground">{t("profile.loadError")}</p>
        </div>
      </DashboardLayout>
    );
  }

  const fullName = `${profile.firstName} ${profile.lastName}`;
  const initials = `${profile.firstName[0]}${profile.lastName[0]}`.toUpperCase();
  const profilePictureUrl = profile.profilePicture ? getProfilePictureUrl(profile.profilePicture) : "";

  // Mock data for the rest of the page (Demo content - not persisted to backend)
  const mockStats = {
    totalStudents: 156,
    activeCourses: 8,
    lessonsCreated: 342,
    avgRating: 4.8,
    hoursTeaching: 1240,
    completionRate: 94,
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Profile Card */}
          <Card className="flex-1">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex flex-col items-center sm:items-start gap-4">
                  <Avatar className="h-24 w-24 ring-4 ring-primary/20">
                    <AvatarImage src={profilePictureUrl} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm" className="gap-2" onClick={() => setIsEditOpen(true)}>
                    <Edit className="h-4 w-4" />
                    {t("profile.editProfile")}
                  </Button>
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">{fullName}</h1>
                    <p className="text-muted-foreground">{profile.roles?.[0] || "Teacher"}</p>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {profile.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {t("common.joinedOn")} {new Date(profile.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 lg:w-64">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{mockStats.totalStudents}</p>
                    <p className="text-xs text-muted-foreground">Total Students</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-chart-2/5 border-chart-2/20">
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-chart-2/10">
                    <Star className="h-5 w-5 text-chart-2" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{mockStats.avgRating}</p>
                    <p className="text-xs text-muted-foreground">Avg Rating</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{mockStats.activeCourses}</p>
                  <p className="text-xs text-muted-foreground">Active Courses</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-chart-3/10">
                  <FileText className="h-5 w-5 text-chart-3" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{mockStats.lessonsCreated}</p>
                  <p className="text-xs text-muted-foreground">Lessons Created</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-chart-4/10">
                  <Clock className="h-5 w-5 text-chart-4" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{mockStats.hoursTeaching}h</p>
                  <p className="text-xs text-muted-foreground">Teaching Hours</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-chart-5/10">
                  <TrendingUp className="h-5 w-5 text-chart-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{mockStats.completionRate}%</p>
                  <p className="text-xs text-muted-foreground">Completion Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="skills">Skills & Certifications</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Activity Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Teaching Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={activityData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="month" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--popover))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="lessons"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          dot={{ fill: "hsl(var(--primary))" }}
                        />
                        <Line
                          type="monotone"
                          dataKey="students"
                          stroke="hsl(var(--chart-2))"
                          strokeWidth={2}
                          dot={{ fill: "hsl(var(--chart-2))" }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Course Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Course Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={courseDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {courseDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--popover))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 mt-4">
                    {courseDistribution.map((item, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-muted-foreground">{item.name}</span>
                        <span className="font-medium text-foreground">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="skills" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Teaching Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">Skills data coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Activity data coming soon...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <EditProfileDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        profile={profile}
        onSave={handleSaveProfile}
        onUpload={handleUploadImage}
        isLoading={isSaving}
        isUploading={isUploading}
      />
    </DashboardLayout>
  );
};

export default TeacherProfile;
