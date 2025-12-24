import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { UpcomingLessons } from "@/components/dashboard/UpcomingLessons";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { StudentProgress } from "@/components/dashboard/StudentProgress";
import { Users, BookOpen, FileCheck, TrendingUp } from "lucide-react";

const Index = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 md:space-y-8">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
            Welcome back, Jane! 👋
          </h1>
          <p className="mt-1 text-muted-foreground">
            Here's what's happening with your students today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Students"
            value={124}
            change="+12 this month"
            changeType="positive"
            icon={Users}
            iconColor="bg-primary/10 text-primary"
            delay={0}
          />
          <StatCard
            title="Active Lessons"
            value={8}
            change="2 scheduled today"
            changeType="neutral"
            icon={BookOpen}
            iconColor="bg-info/10 text-info"
            delay={100}
          />
          <StatCard
            title="Completed Tasks"
            value={342}
            change="+28% vs last week"
            changeType="positive"
            icon={FileCheck}
            iconColor="bg-success/10 text-success"
            delay={200}
          />
          <StatCard
            title="Avg. Progress"
            value="78%"
            change="+5% improvement"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-warning/10 text-warning"
            delay={300}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Takes 2 cols */}
          <div className="space-y-6 lg:col-span-2">
            <UpcomingLessons />
            <RecentActivity />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <StudentProgress />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
