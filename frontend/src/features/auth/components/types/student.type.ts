export interface StudentFacultySignInFormValues {
  surname: string;
  schoolId: string;
  errors: string;
}

export type StudentFaculty = {
  role: "STUDENT" | "FACULTY";
};

export interface LoginStudentFacultyResponse {
  token: string;
  user: StudentFaculty;
}
