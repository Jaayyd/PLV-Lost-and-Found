import { Link } from "react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { AdminSignInForm } from "../components/AdminSignInForm";
import plvLogo from "../../../assets/images/plvLogo.png";

const AdminLogin = () => {
  return (
    <main className="grid min-h-screen grid-cols-1 overflow-x-hidden lg:grid-cols-[44%_56%]">
      <section className="relative isolate hidden min-h-screen flex-col justify-between overflow-hidden bg-[#1b3b8c] px-12 py-12 text-white lg:flex">
        <img
          src={plvLogo}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 z-[-1] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-[0.03]"
        />

        <div className="flex items-center gap-3">
          <img
            src={plvLogo}
            alt="Pamantasan ng Lungsod ng Valenzuela"
            className="h-14 w-14 object-contain"
          />
          <div>
            <h1 className="text-2xl font-bold">
              Integr<span className="highlights-text">IT</span>y
            </h1>
            <p className="text-xs font-bold text-blue-200">
              CAMPUS LOST & FOUND
            </p>
          </div>
        </div>

        <div className="max-w-md space-y-5">
          <div className="flex w-fit items-center gap-2 rounded-md bg-white/10 px-4 py-2">
            <ShieldCheck
              className="h-4 w-4 text-[#FFDF9A]"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-[#FFDF9A]">
              Official Administrative Gateway
            </p>
          </div>
          <h2 className="text-4xl font-bold leading-tight">
            Lost something? <br />
            Found something? <br />
            <span className="text-[#FFDF9A]">Let's get it back</span> to its
            owner.
          </h2>
          <p className="text-blue-100">
            Administrator operations and verification gateway for campus
            claims, inventory, and ownership verification.
          </p>
        </div>

        <footer className="text-sm text-blue-200">
          IntegrITy System · Official Campus Lost & Found Repository
        </footer>
      </section>

      <section className="relative flex min-h-screen flex-col justify-center bg-[#f8fafc] px-6 py-16 sm:px-10 lg:px-20">
        <Link
          to="/login"
          className="absolute top-8 left-6 flex items-center gap-2 text-sm text-gray-600 hover:text-blue-800 sm:left-10 lg:left-20"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Student/Faculty Login
        </Link>

        <div className="mx-auto w-full max-w-md">
          <header className="mb-8 space-y-3">
            <p className="text-sm font-semibold text-blue-800">
              Staff &amp; Management
            </p>
            <h1 className="text-3xl font-bold text-gray-900">
              Administrator Login
            </h1>
            <p className="text-sm text-gray-500">
              Enter your registered email and school ID to access the
              administrator control center.
            </p>
          </header>

          <AdminSignInForm />
        </div>
      </section>
    </main>
  );
};

export default AdminLogin;
