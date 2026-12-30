import { API_URL } from "../../../config/api";
import type {
  AdminSignInFormValues,
  LoginResponse,
} from "../components/types/student.type";

const login = async (body: object): Promise<LoginResponse> => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const result = await response.json();
  if (!response.ok) throw new Error(result.error.message);

  return result.data;
};

export const loginStudentFaculty = ({
  surname,
  schoolId,
}: {
  surname: string;
  schoolId: string;
}) => login({ surname, idNumbers: schoolId });

export const loginAdmin = ({
  email,
  schoolId,
  passwords,
}: AdminSignInFormValues) =>
  login({ email, idNumbers: schoolId, passwords });
