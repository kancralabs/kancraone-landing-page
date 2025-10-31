import { Hero, Features, Modules, UseCases, Footer, Navigation } from "@/components";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <Features />
      <Modules />
      <UseCases />
      <Footer />
    </div>
  );
}
