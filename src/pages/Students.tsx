import { useState, useMemo, useEffect } from "react";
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
import { useLanguage } from "@/lib/LanguageProvider";
import { createClass, getClasses, getClassById, deleteClass, ClassResponse, updateStudentInClass } from "@/lib/api";
import { toast } from "@/components/ui/sonner";

export enum StudentLevel {
  beginner = "beginner",
  intermediate = "intermediate",
  advanced = "advanced",
}

export interface Class {
  id: string;
  name: string;
  description: string;
  color: string;
  level: string;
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
  classId: string;
  isActive: boolean;
}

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
    classId: "2",
    isActive: true,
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
    classId: "3",
    isActive: true,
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
    classId: "1",
    isActive: true,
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
    classId: "2",
    isActive: false,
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
    classId: "4",
    isActive: true,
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
    classId: "1",
    isActive: true,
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
    classId: "2",
    isActive: true,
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
    classId: "3",
    isActive: true,
  },
];

const Students = () => {
  const { t } = useLanguage();
  const [classes, setClasses] = useState<Class[]>([]);
  const [students, setStudents] = useState<Student[]>(initialStudentsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [classFilter, setClassFilter] = useState<string>("all");
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [expandedClasses, setExpandedClasses] = useState<Set<string>>(new Set());
  
  // Class management state
  const [classDialogOpen, setClassDialogOpen] = useState(false);
  const [classToEdit, setClassToEdit] = useState<Class | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [classToDelete, setClassToDelete] = useState<Class | null>(null);
  
  // Invite student state
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [newlyCreatedClassId, setNewlyCreatedClassId] = useState<string | null>(null);
  
  // Loading state
  const [loadingClasses, setLoadingClasses] = useState(true);
  
  // Fetch classes on mount
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoadingClasses(true);
        // Always fetch all classes regardless of filters
        const response = await getClasses(1, 100, levelFilter === "all" ? undefined : levelFilter);
        const classDataList = response.data;

        const mappedClasses: Class[] = classDataList.map((cls: ClassResponse) => ({
          id: cls.id,
          name: cls.name,
          description: cls.description,
          color: cls.color || 'bg-blue-500',
          level: cls.level || StudentLevel.beginner,
        }));
        setClasses(mappedClasses);
        setExpandedClasses(new Set(mappedClasses.map(c => c.id)));

        // Extract students from the API response
        const apiStudents: Student[] = [];
        classDataList.forEach((cls: ClassResponse) => {
          if (cls.students && Array.isArray(cls.students)) {
            cls.students.forEach((student) => {
              apiStudents.push({
                id: student.id,
                name: `${student.firstName} ${student.lastName}`,
                email: student.email,
                avatar: student.profilePicture?.url || "",
                level: student.level,
                progress: 0,
                trend: "stable" as const,
                lastActive: "Recently",
                lessonsCompleted: 0,
                classId: cls.id,
                isActive: student.isActive,
              });
            });
          }
        });
        setStudents(apiStudents);
      } catch (error) {
        console.error("Failed to fetch classes:", error);
        toast.error(t("class.loadError"));
      } finally {
        setLoadingClasses(false);
      }
    };

    fetchClasses();
  }, [toast, levelFilter, t]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesLevel = levelFilter === "all" || student.level === levelFilter;
      const matchesClass = classFilter === "all" || student.classId === classFilter;
      const matchesStatus = 
        statusFilter === "all" || 
        (statusFilter === "active" && student.isActive) ||
        (statusFilter === "inactive" && !student.isActive);
      return matchesSearch && matchesLevel && matchesClass && matchesStatus;
    });
  }, [students, searchQuery, levelFilter, classFilter, statusFilter]);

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

  const handleSaveClass = async (classData: Omit<Class, "id"> & { id?: string }) => {
    try {
      if (classData.id) {
        // Edit existing class - currently not implemented in backend
        setClasses(prev => prev.map(c => c.id === classData.id ? { ...c, ...classData } as Class : c));
        toast.success(t("class.updated"), { description: t("class.updated.desc").replace("{name}", classData.name) });
      } else {
        // Create new class
        const response = await createClass({
          name: classData.name,
          description: classData.description,
          color: classData.color,
        });
        const newClass: Class = {
          id: response.id,
          name: response.name,
          description: response.description,
          color: response.color,
          level: response.level,
        };
        setClasses(prev => [...prev, newClass]);
        setExpandedClasses(prev => new Set([...prev, newClass.id]));
        toast.success(t("class.created"), { description: t("class.created.desc").replace("{name}", classData.name) });
        
        // If class was created from invite dialog, store the ID and reopen invite dialog
        if (newlyCreatedClassId !== null) {
          setNewlyCreatedClassId(response.id);
          setClassDialogOpen(false);
          setInviteDialogOpen(true);
        }
      }
      setClassToEdit(null);
    } catch (error) {
      console.error("Failed to save class:", error);
      toast.error(t("class.createError"));
    }
  };

  const handleDeleteClass = async () => {
    if (!classToDelete) return;
    
    try {
      await deleteClass(classToDelete.id);
      setClasses(prev => prev.filter(c => c.id !== classToDelete.id));
      setExpandedClasses(prev => {
        const next = new Set(prev);
        next.delete(classToDelete.id);
        return next;
      });
      toast.success(t("class.deleted"), { description: t("class.deleted.desc").replace("{name}", classToDelete.name) });
      setClassToDelete(null);
      setDeleteDialogOpen(false);
    } catch (error) {
      console.error("Failed to delete class:", error);
      toast.error(t("class.deleteError"));
    }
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

  const handleMoveStudent = async (studentId: string, newClassId: string) => {
    const student = students.find(s => s.id === studentId);
    const newClass = classes.find(c => c.id === newClassId);
    if (!student || !newClass) return;
    
    try {
      // Get the current class of the student
      const currentClass = classes.find(c => c.id === student.classId);
      if (!currentClass) return;
      
      // Call the API to update the student's class
      await updateStudentInClass(currentClass.id, studentId, { class_id: newClassId });
      
      setStudents(prev => prev.map(s => 
        s.id === studentId ? { ...s, classId: newClassId } : s
      ));
      toast.success(t("students.moveSuccess").replace("{name}", student.name).replace("{class}", newClass.name));
    } catch (error) {
      console.error("Failed to move student:", error);
      toast.error("Failed to move student to class");
    }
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

  const getLevelBadge = (level: string) => {
    switch (level) {
      case StudentLevel.beginner:
        return <Badge variant="outline" className="border-warning/50 text-warning">{t("level.beginner")}</Badge>;
      case StudentLevel.intermediate:
        return <Badge variant="outline" className="border-primary/50 text-primary">{t("level.intermediate")}</Badge>;
      case StudentLevel.advanced:
        return <Badge variant="outline" className="border-success/50 text-success">{t("level.advanced")}</Badge>;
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
            <h1 className="text-2xl font-bold text-foreground">{t("students.title")}</h1>
            <p className="text-muted-foreground">{t("students.description")}</p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={() => { setClassToEdit(null); setClassDialogOpen(true); }}
            >
              <Plus className="h-4 w-4 mr-2" />
              {t("students.addClass")}
            </Button>
            <Button onClick={() => setInviteDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              {t("students.addStudent")}
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("students.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={t("students.filterClass")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("students.allClasses")}</SelectItem>
                {classes.map(cls => (
                  <SelectItem key={cls.id} value={cls.id}>{cls.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder={t("students.filterLevel")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("students.allLevels")}</SelectItem>
                <SelectItem value={StudentLevel.beginner}>{t("level.beginner")}</SelectItem>
                <SelectItem value={StudentLevel.intermediate}>{t("level.intermediate")}</SelectItem>
                <SelectItem value={StudentLevel.advanced}>{t("level.advanced")}</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder={t("students.filterStatus")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("students.allStatus")}</SelectItem>
                <SelectItem value="active">{t("students.statusActive")}</SelectItem>
                <SelectItem value="inactive">{t("students.statusInactive")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

      {/* Grouped by Class */}
        <div className="space-y-4">
          {loadingClasses ? (
            <div className="flex items-center justify-center p-8 text-muted-foreground">
              {t("common.loading")}
            </div>
          ) : classes.length === 0 ? (
            <div className="text-center p-8 text-muted-foreground">
              {t("class.noClasses")}
            </div>
          ) : (
            classes
              .filter(cls => classFilter === "all" || cls.id === classFilter)
              .map(cls => {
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
                            <span className="text-sm font-medium">{t("students.studentCount").replace("{count}", String(classStudents.length))}</span>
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
                            <TableHead className="font-semibold">{t("students.filterLevel")}</TableHead>
                            <TableHead className="font-semibold">{t("students.filterClass")}</TableHead>
                            <TableHead className="font-semibold">{t("students.progress")}</TableHead>
                            <TableHead className="font-semibold">{t("students.lessonCount")}</TableHead>
                            <TableHead className="font-semibold">{t("students.filterStatus")}</TableHead>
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
                                {student.isActive ? (
                                  <Badge className="bg-success/10 text-success border-success/20">{t("students.statusActive")}</Badge>
                                ) : (
                                  <Badge variant="secondary" className="bg-muted text-muted-foreground">{t("students.statusInactive")}</Badge>
                                )}
                              </TableCell>
                              <TableCell>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                      <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedStudent(student); }}>
                                      {t("students.viewProfile")}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={(e) => e.stopPropagation()}>{t("students.sendMessage")}</DropdownMenuItem>
                                    <DropdownMenuItem onClick={(e) => e.stopPropagation()}>{t("students.viewProgress")}</DropdownMenuItem>
                                    <DropdownMenuItem className="text-destructive" onClick={(e) => e.stopPropagation()}>{t("students.remove")}</DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    ) : (
                      <div className="p-6 text-center text-muted-foreground">
                        {t("students.noStudents")}
                      </div>
                    )}
                  </CollapsibleContent>
                </div>
              </Collapsible>
              );
            })
          )}
        </div>

        {/* Summary */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <p>{t("students.showing").replace("{count}", String(filteredStudents.length)).replace("{total}", String(students.length)).replace("{classes}", String(classes.filter(cls => classFilter === "all" || cls.id === classFilter).length))}</p>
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
        classes={classes}
        selectedClass={classFilter !== "all" ? classFilter : undefined}
        newlyCreatedClassId={newlyCreatedClassId}
        onAddClass={() => {
          setNewlyCreatedClassId("pending");
          setInviteDialogOpen(false);
          setClassToEdit(null);
          setClassDialogOpen(true);
        }}
      />
    </DashboardLayout>
  );
};

export default Students;
