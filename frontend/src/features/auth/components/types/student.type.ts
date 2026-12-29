export type Role = "STUDENT" | "FACULTY" | "ADMIN";

export interface StudentFacultySignInFormValues {
  surname: string;
  schoolId: string;
}

export interface AdminSignInFormValues {
  email: string;
  idNumbers: string;
  passwords: string;
}

export interface AuthUser {
  id: number;
  role: Role;
  firstName: string;
  lastName: string;
  idNumber: string;
  email: string;
  profile: {
    department: {
      departmentId: number;
      departmentCode: string;
      departmentName: string;
    };
    course?: { courseId: number; courseCode: string };
    section?: { sectionId: number; sectionName: string };
    staffType?: string;
  };
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}
