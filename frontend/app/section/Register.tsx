import RegisterForm from "../components/register/RegisterForm";
import RegisterHero from "../components/register/RegisterHero";

export default function Register() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#E8F4FC] pb-16 sm:pb-20">
      <RegisterHero />
      <RegisterForm />
    </main>
  );
}
