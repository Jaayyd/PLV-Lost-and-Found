import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { LoginButton } from "../components/common/LoginButton";
import { loginAdmin } from "../services/auth.service";
import { saveSession } from "../services/session";
import type { AdminSignInFormValues } from "../components/types/student.type";

const inputClass = "w-full rounded-lg border border-gray-300 px-4 py-3";

const AdminLogin = () => {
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
    <main className="flex-center min-h-screen p-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm space-y-4"
      >
        <h1 className="text-2xl font-bold">Admin Sign In</h1>

        <input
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
        {errors.email && <p className="error-text">{errors.email.message}</p>}

        <input
          aria-label="Admin ID number"
          placeholder="ADMIN-0001"
          className={inputClass}
          {...register("idNumbers", {
            required: "ID number is required",
            setValueAs: (v: string) => v.trim().toUpperCase(),
            pattern: {
              value: /^ADMIN-\d{4}$/,
              message: "Use ADMIN-NNNN format",
            },
          })}
        />
        {errors.idNumbers && (
          <p className="error-text">{errors.idNumbers.message}</p>
        )}

        <input
          type="password"
          aria-label="Password"
          placeholder="Password"
          className={inputClass}
          {...register("passwords", {
            required: "Password is required",
            minLength: { value: 8, message: "At least 8 characters" },
            maxLength: { value: 40, message: "At most 40 characters" },
          })}
        />
        {errors.passwords && (
          <p className="error-text">{errors.passwords.message}</p>
        )}

        {errors.root && (
          <p className="error-text" role="alert">
            {errors.root.message}
          </p>
        )}

        <LoginButton isSubmitting={isSubmitting} />
      </form>
    </main>
  );
};

export default AdminLogin;
