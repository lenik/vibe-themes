import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import Home from "./pages/Home.jsx";
import Studio from "./pages/Studio.jsx";
import Docs from "./pages/Docs.jsx";

const Demo = lazy(() => import("./pages/Demo.jsx"));

export default function App() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Home />} />
        <Route path="studio" element={<Studio />} />
        <Route path="catalog" element={<Navigate to="/docs/group-persona" replace />} />
        <Route path="docs" element={<Docs />} />
        <Route path="docs/:docId" element={<Docs />} />
        <Route
          path="demo"
          element={
            <Suspense fallback={<div className="p-8 vibe-muted">Loading demo…</div>}>
              <Demo />
            </Suspense>
          }
        />
        <Route
          path="demo/:scene"
          element={
            <Suspense fallback={<div className="p-8 vibe-muted">Loading demo…</div>}>
              <Demo />
            </Suspense>
          }
        />
        <Route path="lab/*" element={<Navigate to="/demo" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
