import { Suspense } from "react";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "Login | SkillSwap Live",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[80vh] grid place-items-center">
          <span className="loading loading-spinner loading-lg text-primary" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}