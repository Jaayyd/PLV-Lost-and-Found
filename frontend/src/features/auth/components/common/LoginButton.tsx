interface LoginButtonProps {
  isSubmitting: boolean;
}

export const LoginButton = ({ isSubmitting }: LoginButtonProps) => {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="w-full rounded-lg bg-blue-900 py-3 font-semibold text-white hover:bg-blue-800"
    >
      {isSubmitting ? "Signing in..." : "Log In to Campus Portal"}
    </button>
  );
};
