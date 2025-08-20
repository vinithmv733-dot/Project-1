import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import SocialLinks from "./components/SocialLinks";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans p-6">
      <h1 className="text-4xl font-bold text-center mb-8">My Portfolio</h1>
      
      <About />
      <Skills />
      <Contact />
      <SocialLinks />
    </div>
  );
}
