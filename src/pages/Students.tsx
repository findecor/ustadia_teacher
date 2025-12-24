import { useState, useMemo } from "react";
import { Search, TrendingUp, TrendingDown, Minus, MoreHorizontal, Users, ChevronDown, ChevronRight, Plus, Pencil, Trash2 } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StudentProfile } from "@/components/students/StudentProfile";
import { ClassManagementDialog } from "@/components/students/ClassManagementDialog";
import { DeleteClassDialog } from "@/components/students/DeleteClassDialog";
import { InviteStudentDialog } from "@/components/students/InviteStudentDialog";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";

export interface Class {
  id: string;
  name: string;
  description: string;
  color: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  avatar: string;
  level: string;
  progress: number;
  trend: "up" | "down" | "stable";
  lastActive: string;
  lessonsCompleted: number;
  status: "active" | "inactive" | "new";
  classId: string;
}

const initialClassesData: Class[] = [
  { id: "1", name: "English 101 - Morning", description: "Beginner English class", color: "bg-blue-500" },
  { id: "2", name: "English 102 - Afternoon", description: "Intermediate English class", color: "bg-green-500" },
  { id: "3", name: "Advanced Conversation", description: "Advanced speaking practice", color: "bg-purple-500" },
  { id: "4", name: "Business English", description: "Professional English skills", color: "bg-orange-500" },
];

const initialStudentsData: Student[] = [
  {
    id: "1",
    name: "Emma Thompson",
    email: "emma.t@email.com",
    avatar: "",
    level: "Intermediate",
    progress: 78,
    trend: "up",
    lastActive: "2 hours ago",
    lessonsCompleted: 24,
    status: "active",
    classId: "2",
  },
  {
    id: "2",
    name: "Marcus Chen",
    email: "marcus.c@email.com",
    avatar: "",
    level: "Advanced",
    progress: 92,
    trend: "up",
    lastActive: "1 day ago",
    lessonsCompleted: 45,
    status: "active",
    classId: "3",
  },
  {
    id: "3",
    name: "Sofia Rodriguez",
    email: "sofia.r@email.com",
    avatar: "",
    level: "Beginner",
    progress: 34,
    trend: "stable",
    lastActive: "3 hours ago",
    lessonsCompleted: 8,
    status: "new",
    classId: "1",
  },
  {
    id: "4",
    name: "James Wilson",
    email: "james.w@email.com",
    avatar: "",
    level: "Intermediate",
    progress: 65,
    trend: "down",
    lastActive: "1 week ago",
    lessonsCompleted: 18,
    status: "inactive",
    classId: "2",
  },
  {
    id: "5",
    name: "Aisha Patel",
    email: "aisha.p@email.com",
    avatar: "",
    level: "Advanced",
    progress: 88,
    trend: "up",
    lastActive: "5 hours ago",
    lessonsCompleted: 52,
    status: "active",
    classId: "4",
  },
  {
    id: "6",
    name: "Oliver Brown",
    email: "oliver.b@email.com",
    avatar: "",
    level: "Beginner",
    progress: 22,
    trend: "up",
    lastActive: "1 hour ago",
    lessonsCompleted: 5,
    status: "new",
    classId: "1",
  },
  {
    id: "7",
    name: "Yuki Tanaka",
    email: "yuki.t@email.com",
    avatar: "",
    level: "Intermediate",
    progress: 71,
    trend: "stable",
    lastActive: "2 days ago",
    lessonsCompleted: 28,
    status: "active",
    classId: "2",
  },
  {
    id: "8",
    name: "Lucas Müller",
    email: "lucas.m@email.com",
    avatar: "",
    level: "Advanced",
    progress: 95,
    trend: "up",
    lastActive: "30 minutes ago",
    lessonsCompleted: 67,
    status: "active",
    classId: "3",
  },
];

const Students = () => {
  const { toast } = useToast();
  const [classes, setClasses] = useState<Class[]>(initialClassesData);
  const [students, setStudents] = useState<Student[]>(initialStudentsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [classFilter, setClassFilter] = useState<string>("all");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [expandedClasses, setExpandedClasses] = useState<Set<string>>(new Set(initialClassesData.map(c => c.id)));
  
  // Class management state
  const [classDialogOpen, setClassDialogOpen] = useState(false);
  const [classToEdit, setClassToEdit] = useState<Class | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [classToDelete, setClassToDelete] = useState<Class | null>(null);
  
  // Invite student state
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = levelFilter === "all" || student.level === levelFilter;
      const matchesStatus = statusFilter === "all" || student.status === statusFilter;
      const matchesClass = classFilter === "all" || student.classId === classFilter;
      return matchesSearch && matchesLevel && matchesStatus && matchesClass;
    });
  }, [students, searchQuery, levelFilter, statusFilter, classFilter]);

  const studentsByClass = useMemo(() => {
    const grouped: Record<string, Student[]> = {};
    classes.forEach(cls => {
      grouped[cls.id] = filteredStudents.filter(s => s.classId === cls.id);
    });
    return grouped;
  }, [classes, filteredStudents]);

  const toggleClass = (classId: string) => {
    setExpandedClasses(prev => {
      const next = new Set(prev);
      if (next.has(classId)) {
        next.delete(classId);
      } else {
        next.add(classId);
      }
      return next;
    });
  };

  const handleSaveClass = (classData: Omit<Class, "id"> & { id?: string }) => {
    if (classData.id) {
      // Edit existing class
      setClasses(prev => prev.map(c => c.id === classData.id ? { ...c, ...classData } as Class : c));
      toast({ title: "Class updated", description: `"${classData.name}" has been updated.` });
    } else {
      // Create new class
      const newClass: Class = {
        ...classData,
        id: Date.now().toString(),
      };
      setClasses(prev => [...prev, newClass]);
      setExpandedClasses(prev => new Set([...prev, newClass.id]));
      toast({ title: "Class created", description: `"${classData.name}" has been created.` });
    }
    setClassToEdit(null);
  };

  const handleDeleteClass = () => {
    if (!classToDelete) return;
    
    setClasses(prev => prev.filter(c => c.id !== classToDelete.id));
    setExpandedClasses(prev => {
      const next = new Set(prev);
      next.delete(classToDelete.id);
      return next;
    });
    toast({ title: "Class deleted", description: `"${classToDelete.name}" has been deleted.` });
    setClassToDelete(null);
    setDeleteDialogOpen(false);
  };

  const openEditDialog = (cls: Class, e: React.MouseEvent) => {
    e.stopPropagation();
    setClassToEdit(cls);
    setClassDialogOpen(true);
  };

  const openDeleteDialog = (cls: Class, e: React.MouseEvent) => {
    e.stopPropagation();
    setClassToDelete(cls);
    setDeleteDialogOpen(true);
  };

  const handleMoveStudent = (studentId: string, newClassId: string) => {
    const student = students.find(s => s.id === studentId);
    const newClass = classes.find(c => c.id === newClassId);
    if (!student || !newClass) return;
    
    setStudents(prev => prev.map(s => 
      s.id === studentId ? { ...s, classId: newClassId } : s
    ));
    toast({ 
      title: "Student moved", 
      description: `${student.name} has been moved to ${newClass.name}.` 
    });
  };

  const getTrendIcon = (trend: Student["trend"]) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-destructive" />;
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: Student["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-success/10 text-success border-success/20">Active</Badge>;
      case "inactive":
        return <Badge variant="secondary" className="bg-muted text-muted-foreground">Inactive</Badge>;
      case "new":
        return <Badge className="bg-info/10 text-info border-info/20">New</Badge>;
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "Beginner":
        return <Badge variant="outline" className="border-warning/50 text-warning">Beginner</Badge>;
      case "Intermediate":
        return <Badge variant="outline" className="border-primary/50 text-primary">Intermediate</Badge>;
      case "Advanced":
        return <Badge variant="outline" className="border-success/50 text-success">Advanced</Badge>;
      default:
        return <Badge variant="outline">{level}</Badge>;
    }
  };

  // Show student profile if selected
  if (selectedStudent) {
    return (
      <DashboardLayout>
        <StudentProfile 
          student={selectedStudent} 
          onBack={() => setSelectedStudent(null)} 
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Students</h1>
            <p className="text-muted-foreground">Manage and track your students' progress</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => { setClassToEdit(null); setClassDialogOpen(true); }}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Class
            </Button>
            <Button onClick={() => setInviteDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Student
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                {classes.map(cls => (
                  <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="new">New</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grouped by Class */}
        <div className="space-y-4">
          {classes.map(cls => {
            const classStudents = studentsByClass[cls.id] || [];
            const isExpanded = expandedClasses.has(cls.id);

            return (
              <Collapsible key={cls.id} open={isExpanded} onOpenChange={() => toggleClass(cls.id)}>
                <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
                  <CollapsibleTrigger asChild>
                    <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${cls.color}`} />
                        <div>
                          <h3 className="font-semibold text-foreground">{cls.name}</h3>
                          <p className="text-sm text-muted-foreground">{cls.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span className="text-sm font-medium">{classStudents.length} students</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={(e) => openEditDialog(cls, e)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                            onClick={(e) => openDeleteDialog(cls, e)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        {isExpanded ? (
                          <ChevronDown className="h-5 w-5 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    {classStudents.length > 0 ? (
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-muted/50">
                            <TableHead className="font-semibold">Student</TableHead>
                            <TableHead className="font-semibold">Level</TableHead>
                            <TableHead className="font-semibold">Class</TableHead>
                            <TableHead className="font-semibold">Progress</TableHead>
                            <TableHead className="font-semibold">Lessons</TableHead>
                            <TableHead className="font-semibold">Last Active</TableHead>
                            <TableHead className="font-semibold">Status</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {classStudents.map((student, index) => (
                            <TableRow 
                              key={student.id}
                              className="hover:bg-muted/30 transition-colors cursor-pointer"
                              style={{ animationDelay: `${index * 50}ms` }}
                              onClick={() => setSelectedStudent(student)}
                            >
                              <TableCell>
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-10 w-10">
                                    <AvatarImage src={student.avatar} />
                                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                      {student.name.split(" ").map((n) => n[0]).join("")}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="min-w-0">
                                    <p className="font-medium text-foreground truncate">{student.name}</p>
                                    <p className="text-sm text-muted-foreground truncate">{student.email}</p>
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>{getLevelBadge(student.level)}</TableCell>
                              <TableCell onClick={(e) => e.stopPropagation()}>
                                <Select
                                  value={student.classId}
                                  onValueChange={(value) => handleMoveStudent(student.id, value)}
                                >
                                  <SelectTrigger className="w-[160px] h-8 text-sm">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {classes.map(c => (
                                      <SelectItem key={c.id} value={c.id}>
                                        <div className="flex items-center gap-2">
                                          <div className={`w-2 h-2 rounded-full ${c.color}`} />
                                          {c.name}
                                        </div>
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-3 min-w-[120px]">
                                  <Progress value={student.progress} className="h-2 flex-1" />
                                  <div className="flex items-center gap-1">
                                    <span className="text-sm font-medium w-8">{student.progress}%</span>
                                    {getTrendIcon(student.trend)}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <span className="font-medium">{student.lessonsCompleted}</span>
                              </TableCell>
                              <TableCell>
                                <span className="text-muted-foreground">{student.lastActive}</span>
                              </TableCell>
                              <TableCell>{getStatusBadge(student.status)}</TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); }}>
                                      View Profile
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={(e) => e.stopPropagation()}>Send Message</DropdownMenuItem>
                                    <DropdownMenuItem onClick={(e) => e.stopPropagation()}>View Progress</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive" onClick={(e) => e.stopPropagation()}>Remove</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="p-6 text-center text-muted-foreground">
                        No students in this class match the current filters
                      </div>
                    )}
                  </CollapsibleContent>
                </div>
              </Collapsible>
            );
          })}
        </div>

        {/* Summary */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>Showing {filteredStudents.length} of {students.length} students across {classes.length} classes</p>
        </div>
      </div>

      {/* Dialogs */}
      <ClassManagementDialog
        open={classDialogOpen}
        onOpenChange={setClassDialogOpen}
        classToEdit={classToEdit}
        onSave={handleSaveClass}
      />

      <DeleteClassDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        classToDelete={classToDelete}
        studentCount={classToDelete ? students.filter(s => s.classId === classToDelete.id).length : 0}
        onConfirm={handleDeleteClass}
      />

      <InviteStudentDialog
        open={inviteDialogOpen}
        onOpenChange={setInviteDialogOpen}
      />
    </DashboardLayout>
  );
};

export default Students;
