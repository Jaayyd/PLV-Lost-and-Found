import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { IdCard, LockKeyhole, Mail } from "lucide-react";
import { LoginButton } from "./common/LoginButton";
import { loginAdmin } from "../services/auth.service";
import { saveSession } from "../services/session";
import type { AdminSignInFormValues } from "./types/student.type";

const inputClass =
  "w-full rounded-lg border border-gray-300 py-3 pr-4 pl-12 outline-none focus:border-blue-800";

export const AdminSignInForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<AdminSignInFormValues>();

  const onSubmit = async (values: AdminSignInFormValues) => {
    try {
      saveSession(await loginAdmin(values), false);
      navigate("/admin", { replace: true });
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Login failed",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="admin-email" className="text-label">
          Email
        </label>
        <div className="relative">
          <Mail
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="admin-email"
            type="email"
            aria-label="Email"
            placeholder="name@plv.edu.ph"
            className={inputClass}
            {...register("email", {
              required: "Email is required",
              setValueAs: (v: string) => v.trim().toLowerCase(),
              pattern: {
                value: /@plv\.edu\.ph$/,
                message: "Use your @plv.edu.ph email",
              },
            })}
          />
        </div>
        {errors.email && (
          <p className="error-text">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="admin-school-id" className="text-label">
          School ID
        </label>
        <div className="relative">
          <IdCard
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="admin-school-id"
            aria-label="School ID"
            placeholder="ADMIN-0001"
            className={inputClass}
            {...register("schoolId", {
              required: "School ID is required",
              setValueAs: (v: string) => v.trim().toUpperCase(),
              pattern: {
                value: /^ADMIN-\d{4}$/,
                message: "Use ADMIN-NNNN format",
              },
            })}
          />
        </div>
        {errors.schoolId && (
          <p className="error-text">{errors.schoolId.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="admin-password" className="text-label">
          Password
        </label>
        <div className="relative">
          <LockKeyhole
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="admin-password"
            type="password"
            aria-label="Password"
            placeholder="Password"
            className={inputClass}
            {...register("passwords", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "At least 8 characters",
              },
              maxLength: { value: 40, message: "At most 40 characters" },
            })}
          />
        </div>
        {errors.passwords && (
          <p className="error-text">{errors.passwords.message}</p>
        )}
      </div>

      {errors.root && (
        <p className="error-text" role="alert">
          {errors.root.message}
        </p>
      )}

      <LoginButton isSubmitting={isSubmitting} />
    </form>
  );
};