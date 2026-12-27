import { API_URL } from "../../../config/api";

interface LoginCredentials {
  surname: string;
  schoolId: string;
}

export const loginStudentFaculty = async ({
  surname,
  schoolId,
}: LoginCredentials) => {
  const isFaculty = schoolId.startsWith("FAC-");

  const credentials = isFaculty
    ? { surname, facultyNumber: schoolId }
    : { surname, idNumbers: schoolId };

  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error.message);
  }

  return result.data;
};