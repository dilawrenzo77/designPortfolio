import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Service from "./components/Service";
import Contacts from "./components/Contacts";

export default function Home() {
  return (
    <main className="space-y-15">
      <Hero />
      <Service />
      <Projects />
      <Contacts />
    </main>
  )
}