import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "./i18n";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Features } from "./pages/Features";
import { Guide } from "./pages/Guide";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="fitur" element={<Features />} />
            <Route path="panduan" element={<Guide />} />
            <Route path="tentang" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
