import { Routes, Route } from "react-router-dom";

import { ErrorBoundary } from "@/components/error-boundary";
import HomePage from "@/routes/index";
import AboutPage from "@/routes/about";
import ContactPage from "@/routes/contact";
import ProcessPage from "@/routes/process";
import ServicesPage from "@/routes/services";
import VirtualToursPage from "@/routes/virtual-tours";
import WorkPage from "@/routes/work";
import NotFound from "@/routes/not-found";

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/virtual-tours" element={<VirtualToursPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  );
}
