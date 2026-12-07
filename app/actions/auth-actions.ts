"use server";

import { SignInFormData } from "@/components/auth/signin/SignInPageContainer";
import { SignUpFormData } from "@/components/auth/signup/SignUpPageContainer";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const signUp = async (formData: SignUpFormData) => {
  const result = await auth.api.signUpEmail({
    body: { ...formData, callbackURL: "/" },
  });

  return result;
};

const signIn = async ({ email, password }: SignInFormData) => {
  const result = await auth.api.signInEmail({
    body: { email, password, callbackURL: "/" },
  });

  return result;
};

const signOut = async () => {
  const result = await auth.api.signOut({
    headers: await headers(),
  });

  return result;
};

export { signUp, signIn, signOut };
