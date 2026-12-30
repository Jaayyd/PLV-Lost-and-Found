import { Link } from "react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { AdminSignInForm } from "../components/AdminSignInForm";
import plvLogo from "../../../assets/images/plvLogo.png";

const AdminLogin = () => {
  return (
    <main className="auth-layout">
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
              className="h-4 w-4 text-[#FFDF9A]"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-[#FFDF9A]">
              Official Administrative Gateway
            </p>
          </div>
          <h2 className="auth-hero-title">
            <div>Lost something?</div>
            <div>Found something?</div>
            <div>
              <span className="highlights-text">Let's get it back</span> to its
              owner.
            </div>
          </h2>
          <p className="auth-hero-description">
            Administrator Operations & Verification Gateway — Oversee campus claims, log surrender items, manage custody protocols, and verify legitimate ownership across facilities.
          </p>
        </div>

        <footer className="auth-footer">
          IntegrITy System · Official Campus Lost & Found Repository
        </footer>
      </section>

      <section className="auth-right-panel">
        <Link
          to="/login"
          className="absolute top-8 left-6 flex items-center gap-2 text-sm text-gray-600 hover:text-blue-800 sm:left-10 lg:left-20"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Student/Faculty Login
        </Link>

        <div className="auth-content">
          <header className="auth-header">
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
