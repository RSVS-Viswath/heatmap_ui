import { BrowserRouter, Route, Routes } from "react-router-dom";
import HeatmapPage from "./pages/heatmap.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[linear-gradient(180deg,#f7f1e8_0%,#efe6d7_100%)] px-4 py-6 md:px-8 md:py-10">
        <div className="mx-auto max-w-7xl">
          <Routes>
            <Route path="*" element={<HeatmapPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
