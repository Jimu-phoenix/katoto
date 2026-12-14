import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Administration } from "@/pages/Administration";
import { Academics } from "@/pages/Academics";
import { News, NewsDetail } from "@/pages/News";
import { Admissions } from "@/pages/Admissions";
import { Gallery } from "@/pages/Gallery";
import { Contact } from "@/pages/Contact";
import { AdminPreview } from "@/pages/AdminPreview";
import { SiteContentProvider } from "@/context/SiteContent";

export default function App() {
  return (
    <SiteContentProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/administration" element={<Administration />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:slug" element={<NewsDetail />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin-preview" element={<AdminPreview />} />
          </Route>
        </Routes>
      </Router>
    </SiteContentProvider>
  );
}
