import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, BookOpen, MapPin, School, GraduationCap, ArrowRight, ChevronRight } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { getClassName } from "@shared/classUtils";

interface TeacherClass {
  id: string;
  grade: string;
  section: string | null;
  room: string | null;
  studentCount: number;
  role: string;
  subjects: string[];
}

export default function TeacherMyClassesPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const { data: classesData, isLoading } = useQuery<{ classes: TeacherClass[] }>({
    queryKey: ["/api/teachers", user?.teacherId, "classes"],
    queryFn: async () => {
      const response = await apiRequest("GET", `/api/teachers/${user?.teacherId}/classes`);
      return response.json();
    },
    enabled: !!user?.teacherId,
  });

  const classes = classesData?.classes || [];

  const getRoleGradient = (role: string) => {
    if (role === "Class Teacher & Subject Teacher") {
      return "from-indigo-500 to-purple-600";
    } else if (role === "Class Teacher") {
      return "from-blue-500 to-cyan-600";
    } else {
      return "from-emerald-500 to-teal-600";
    }
  };

  const getRoleBadgeClass = (role: string) => {
    if (role === "Class Teacher & Subject Teacher") {
      return "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800";
    } else if (role === "Class Teacher") {
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800";
    } else {
      return "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
    }
  };

  if (user?.role !== 'teacher') {
    return (
      <div className="container mx-auto py-8">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-muted-foreground">Access Denied</h2>
              <p className="text-muted-foreground">This page is only available to teachers.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950/20">
      <div className="container mx-auto py-6 md:py-10 space-y-8">
        {/* Enhanced Header */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-700 dark:via-purple-700 dark:to-pink-700 p-4 md:p-5 shadow-xl">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtNi42MjcgNS4zNzMtMTIgMTItMTJzMTIgNS4zNzMgMTIgMTItNS4zNzMgMTItMTIgMTItMTItNS4zNzMtMTItMTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                <School className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white">My Classes</h1>
                <p className="text-xs md:text-sm text-white/90">
                  Classes you teach or manage
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <div className="flex -space-x-1.5">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <GraduationCap className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <BookOpen className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
              <span className="text-white/90 text-xs font-medium ml-1">{classes.length} {classes.length === 1 ? 'Class' : 'Classes'}</span>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="h-[280px] border-2">
                <CardHeader className="pb-3">
                  <Skeleton className="h-7 w-36" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : classes.length === 0 ? (
          <Card className="border-2 border-dashed border-gray-300 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
            <CardContent className="pt-16 pb-16">
              <div className="text-center space-y-4">
                <div className="flex justify-center">
                  <div className="p-6 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl">
                    <GraduationCap className="h-16 w-16 text-indigo-600 dark:text-indigo-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">No Classes Assigned</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 max-w-md mx-auto">
                    You don't have any classes assigned yet. Contact your administrator for class assignments.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {classes.map((classItem) => (
              <Card
                key={classItem.id}
                className="group relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 border-2 border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 bg-white dark:bg-gray-900"
                onClick={() => setLocation(`/my-classes/${classItem.id}`)}
              >
                {/* Gradient Header */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${getRoleGradient(classItem.role)}`}></div>
                
                <CardHeader className="pb-2 pt-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1.5">
                        Class {getClassName(classItem.grade, classItem.section)}
                      </CardTitle>
                      <Badge className={`${getRoleBadgeClass(classItem.role)} text-xs font-medium`}>
                        {classItem.role}
                      </Badge>
                    </div>
                    <div className={`p-1.5 bg-gradient-to-br ${getRoleGradient(classItem.role)} rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <School className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-2.5 pb-4">
                  {/* Room Info */}
                  <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="p-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-md">
                      <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Room</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
                        {classItem.room || "Not assigned"}
                      </p>
                    </div>
                  </div>

                  {/* Student Count */}
                  <div className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="p-1.5 bg-emerald-100 dark:bg-emerald-900/30 rounded-md">
                      <Users className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Students</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                        {classItem.studentCount} {classItem.studentCount === 1 ? 'Student' : 'Students'}
                      </p>
                    </div>
                  </div>

                  {/* Subjects */}
                  {classItem.subjects.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                        <BookOpen className="h-3 w-3" />
                        <span>SUBJECTS TAUGHT</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {classItem.subjects.map((subject, index) => (
                          <Badge 
                            key={index} 
                            variant="outline" 
                            className="text-xs bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/50"
                          >
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* View Details Arrow */}
                  <div className="flex items-center justify-end gap-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 group-hover:gap-2 transition-all pt-1">
                    <span>View Details</span>
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
