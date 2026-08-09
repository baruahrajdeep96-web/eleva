import Header from "@/components/Header";
import HorizontalHome from "@/components/HorizontalHome";
import { FloatingActions, SiteFooter } from "@/components/Sections";

export default function Home() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <HorizontalHome />
      </main>
      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
