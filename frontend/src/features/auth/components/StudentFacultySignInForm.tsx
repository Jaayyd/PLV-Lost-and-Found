import { useState } from "react";
import { LoginButton } from "./common/LoginButton";
import RememberCheckedBox from "./common/RememberCheckedBox";
import { loginStudentFaculty } from "../services/auth.service";
import { useNavigate } from "react-router";

import { IdCard, User } from "lucide-react";
import type { SubmitHandler } from "react-hook-form";
import { useForm } from "react-hook-form";
import type {
  StudentFacultySignInFormValues,
  LoginResponse,
} from "./types/student.type";
import { saveSession } from "../services/session";

export const StudentFacultySignInForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<StudentFacultySignInFormValues>();
  const [remember, setRemember] = useState<boolean>(false);
  const navigate = useNavigate();

  const onSubmit: SubmitHandler<StudentFacultySignInFormValues> = async ({
    surname,
    schoolId,
  }) => {
    try {
      const result: LoginResponse = await loginStudentFaculty({
        surname: surname,
        schoolId: schoolId,
      });

      console.log(result);
      saveSession(result, remember);
      if (result.user?.role === "STUDENT" || result.user?.role === "FACULTY") {
        navigate("/member");
      }
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Login failed",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="surname" className="text-label">
          Surname
        </label>

        <div className="relative mt-1">
          <User
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="surname"
            type="text"
            {...register("surname", {
              required: "Surname is required",
              setValueAs: (v: string) => v.trim(),
              minLength: { value: 2, message: "At least 2 characters" },
              maxLength: { value: 20, message: "At most 20 characters" },
            })}
            placeholder="e.g., Dela Cruz"
            className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-12 outline-none focus:border-blue-800"
          />
        </div>

        {errors.surname && (
          <p className="error-text">{errors.surname.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="schoolId" className="text-label">
          School ID Number
        </label>

        <div className="relative mt-1">
          <IdCard
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="schoolId"
            type="text"
            {...register("schoolId", {
              required: "School ID is required",
              setValueAs: (v: string) => v.trim().toUpperCase(),
              pattern: {
                value: /^(\d{2}|FAC)-\d{4}$/,
                message: "Use 25-NNNN or FAC-NNNN format",
              },
            })}
            placeholder="25-0001 or FAC-0001"
            className="w-full rounded-lg border border-gray-300 py-3 pr-4 pl-12 outline-none focus:border-blue-800"
          />
        </div>

        {errors.schoolId && (
          <p className="error-text">{errors.schoolId.message}</p>
        )}

        {errors.root && (
          <p className="error-text" role="alert">
            {errors.root.message}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <RememberCheckedBox checked={remember} onChange={setRemember} />
      </div>

      <LoginButton isSubmitting={isSubmitting} />
    </form>
  );
};
