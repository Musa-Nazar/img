"use client";
import { signUp } from "@/app/actions/auth-actions";
import { User2 } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";

export interface SignUpFormData {
  name: string;
  email: string;
  password: string;
}

const SignUpPageContainer: React.FC = () => {
  // FORM DATA
  const [formData, setFormData] = useState<SignUpFormData>({
    name: "",
    email: "",
    password: "",
  });

  // SUBMIT TRANSITION
  const [isSubmitting, startTransition] = useTransition();

  // HANDLER
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    console.log(formData);
  };

  // HANDLE SUBMIT
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    // SIGN UP
    startTransition(async () => {
      try {
        const result = await signUp(formData);
        console.log(result);
      } catch (error: any) {
        console.log(error?.message);
        console.log(error);
      }
    });
  };

  // XML
  const xml: React.ReactNode = (
    <main className="w-full bg-surface min-h-screen bg-surface font-body-md text-on-surface antialiased pt-15">
      <div className="relative w-full max-w-[540px] my-auto z-10 mx-auto">
        {/* <!-- Elevated Auth Card --> */}
        <div className="bg-surface-container-lowest rounded-xl shadow-xl shadow-surface-dim/40 p-space-lg sm:p-space-xl flex flex-col">
          {/* <!-- Institutional Insignia & Brand Header --> */}
          <div className="flex flex-col items-center text-center space-y-space-xs mb-space-lg">
            <div className="w-14 h-14 rounded-full bg-surface-container-low flex items-center justify-center text-primary mb-space-xs shadow-sm">
              <span
                className="material-symbols-outlined text-[30px]"
                style={{ fontVariationSettings: "FILL 1" }}
              >
                assured_workload
              </span>
            </div>
            <div className="space-y-1">
              <span className="font-label-sm text-label-sm tracking-widest uppercase text-tertiary font-bold">
                Movement for Rights &amp; Dignity
              </span>
              <h1 className="font-headline-md text-headline-md text-on-surface tracking-tight">
                IMG Foundation
              </h1>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Staff, Editorial Board &amp; Authorized Contributor Access
              </p>
            </div>
          </div>

          {/* <!-- Sign-In Form --> */}
          <form className="space-y-space-md" onSubmit={handleSubmit}>
            {/* NAME */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="name"
                >
                  Full Name
                </label>
              </div>
              <div className="relative flex items-center">
                <User2 className="absolute left-3.5 text-outline text-[20px] pointer-events-none" />
                <input
                  className="w-full h-12 pl-11 pr-4 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  type="text"
                  onChange={handleChange}
                />
              </div>

              {/* EMAIL */}
              <div className="flex justify-between items-center">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="work-email"
                >
                  Email
                </label>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  alternate_email
                </span>
                <input
                  className="w-full h-12 pl-11 pr-4 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all"
                  id="work-email"
                  name="email"
                  placeholder="e.g, editor@imgfoundation.org"
                  required
                  type="email"
                  onChange={handleChange}
                />
              </div>
            </div>
            {/* <!-- Password Input Field --> */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label
                  className="font-label-md text-label-md text-on-surface"
                  htmlFor="work-password"
                >
                  Security Credential
                </label>
                <Link
                  className="font-label-sm text-label-sm text-primary hover:text-tertiary transition-colors underline underline-offset-2"
                  href="#forgot"
                >
                  Forgot credential?
                </Link>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-3.5 text-outline text-[20px] pointer-events-none">
                  lock
                </span>
                <input
                  className="w-full h-12 pl-11 pr-11 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all tracking-widest"
                  id="work-password"
                  name="password"
                  placeholder="••••••••••••••••"
                  required
                  type="password"
                  onChange={handleChange}
                />
                <button
                  aria-label="Toggle password visibility"
                  className="absolute right-3.5 w-8 h-8 flex items-center justify-center text-outline hover:text-on-surface transition-colors"
                  type="button"
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    id="password-toggle-icon"
                  >
                    visibility
                  </span>
                </button>
              </div>
            </div>
            {/* <!-- Station Trust Checkbox --> */}

            {/* <!-- Primary Submit Action --> */}
            <div className="pt-2">
              <button
                className="w-full h-12 bg-primary-container hover:bg-primary active:scale-[0.99] text-on-primary rounded-lg font-label-lg text-label-lg flex items-center justify-center space-x-2 transition-all shadow-md shadow-primary/20"
                id="submit-btn"
                type="submit"
              >
                <span className="material-symbols-outlined text-[20px]">
                  login
                </span>
                <span id="submit-btn-text">
                  {isSubmitting ? "Loading..." : "Sign Up to The Foundation"}
                </span>
              </button>
            </div>
          </form>
          {/* <!-- Compliance & Security Footnote --> */}

          {/* <!-- Secondary Support Utilities --> */}
          <div className="mt-space-md pt-space-sm flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
            <Link
              className="hover:text-primary transition-colors flex items-center space-x-1"
              href="#request-access"
            >
              <span className="material-symbols-outlined text-[16px]">
                badge
              </span>
              <span>Request Press Clearance</span>
            </Link>
            <span className="text-outline/40">•</span>
            <Link
              className="hover:text-primary transition-colors flex items-center space-x-1"
              href="#helpdesk"
            >
              <span className="material-symbols-outlined text-[16px]">
                support_agent
              </span>
              <span>IT Field Support Desk</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
  return xml;
};

export default SignUpPageContainer;
