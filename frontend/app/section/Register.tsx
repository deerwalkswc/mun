import RegisterForm from "../components/register/RegisterForm";
import RegisterHero from "../components/register/RegisterHero";

export default function Register() {
  return (
    <main className="min-h-screen bg-[#EAF4FB] pb-16 sm:pb-20">
      <RegisterHero />
      <RegisterForm />
    </main>
  );
}
