import { StudentFacultySignInForm } from "../components/StudentFacultySignInForm";
import plvLogo from "../../../assets/images/plvLogo.png";
import { ShieldCheck } from "lucide-react";

const StudentFacultyLogin = () => {
  return (
    <main className="auth-layout">
      {/* Left Panel */}
      <section className="auth-left-panel">
        <img
          src={plvLogo}
          alt=""
          aria-hidden="true"
          className="auth-watermark"
        />

        <div className="auth-brand">
          <img
            src={plvLogo}
            alt="Pamantasan ng Lungsod ng Valenzuela"
            className="auth-brand-logo"
          />
          <div>
            <h1 className="auth-brand-title">
              Integr<span className="highlights-text">IT</span>y
            </h1>
            <p className="auth-brand-subtitle">
              CAMPUS LOST & FOUND
            </p>
          </div>
        </div>

        <div className="auth-hero-content">
          <div className="auth-hero-badge">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[#FFDF9A]"
              aria-hidden="true"
            />
            <p className="text-[14px] text-[#FFDF9A] font-semibold">
              Institutional Campus Recovery Network
            </p>
          </div>

          <h2 className="auth-hero-title">
            <div>Lost something?</div>

            <div>Found something?</div>

            <div>
              {" "}
              <span className="highlights-text">Let's get it back</span> to its
              owner.
            </div>
          </h2>

          <p className="auth-hero-description">
            The university's centralized inventory system connecting students,
            security guards, and faculty offices in real time.
          </p>
        </div>

        <footer className="auth-footer">
          IntegrITy System · Official Campus Lost & Found Repository
        </footer>
      </section>

      {/* Right Panel */}

      <section className="auth-right-panel">
        <p className="absolute top-6 right-6 text-xs text-gray-500 sm:top-8 sm:right-10 sm:text-sm lg:right-20">
          Academic Year 2024-2025
        </p>
        <div className="auth-content">
          <header className="auth-header">
            <p className="text-sm text-gray-500">
              Campus Student & Faculty Services
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              Sign In to IntegrITy
            </h1>

            <p className="text-sm text-gray-500">
              Enter your registered surname and school ID number to view,
              report, or file claims on recorded items.
            </p>
          </header>

          <StudentFacultySignInForm />

          <div className="rounded-lg bg-blue-50 p-5">
            <h3 className="font-semibold text-blue-900">No account yet?</h3>

            <p className="mt-2 text-sm text-gray-600">
              Your account is created and provisioned directly by the Campus
              Registrar and Admin.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default StudentFacultyLogin;
