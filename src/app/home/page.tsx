import { AuthGate } from "@/components/auth-gate";
import { RomanticApp } from "@/components/romantic-app";

export default function HomePage() {
  return (
    <AuthGate>
      <RomanticApp />
    </AuthGate>
  );
}
