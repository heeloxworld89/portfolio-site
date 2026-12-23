import "./styles/theme/scss/main.scss";
import "react-toastify/dist/ReactToastify.css";
// In the entry bundle (not a lazy chunk) so the prerendered HTML is styled on first paint.
import "./site/site.css";
import { ToastContainer } from "react-toastify";
import { Route, Routes } from "react-router-dom";
import { lazy, Suspense, type ComponentType } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { isChunkLoadError, isReloading, recoverFromStaleChunk, untilReload } from "./utils/chunkRecovery";

// If a page chunk fails to load, Vite's preload helper (after our
// vite:preloadError handler) resolves the import to undefined. Wait for the
// recovery reload if one is running; otherwise fail with a readable message
// rather than "Cannot read properties of undefined (reading 'default')".
const PAGE_LOAD_FAILED = "This page could not finish loading. Please reload.";
function lazyPage<T extends ComponentType>(load: () => Promise<{ default: T }>) {
  return lazy(() =>
    load()
      .then((mod) => {
        if (mod) return mod;
        if (isReloading()) return untilReload<never>();
        throw new Error(PAGE_LOAD_FAILED);
      })
      .catch((err) => {
        if (isChunkLoadError(err) && recoverFromStaleChunk(String(err))) return untilReload<never>();
        throw err;
      })
  );
}

const Home = lazyPage(() => import("./site/pages/Home"));
const ResearchPage = lazyPage(() => import("./site/pages/ResearchPage"));
const WorkPage = lazyPage(() => import("./site/pages/WorkPage"));
const AboutPage = lazyPage(() => import("./site/pages/AboutPage"));
const EvidencePage = lazyPage(() => import("./site/pages/EvidencePage"));
const DeepMathPage = lazyPage(() => import("./site/pages/DeepMathPage"));
const DeadChannelsPage = lazyPage(() => import("./site/pages/DeadChannelsPage"));
const ReviewersReadPage = lazyPage(() => import("./site/pages/ReviewersReadPage"));
const ArticlesPage = lazyPage(() => import("./site/pages/ArticlesPage"));
const LunarFirePage = lazyPage(() => import("./site/pages/LunarFirePage"));
const ManifestoPage = lazyPage(() => import("./site/pages/ManifestoPage"));
const NotFoundPage = lazyPage(() => import("./site/pages/NotFoundPage"));

import ScrollTopBehaviour from "./components/common/ScrollToTopBehaviour";
import GlobaleffectProvider from "./components/common/GlobaleffectProvider";
import { ModalUIProvider } from "./context/ModalUIContext";

function App() {
  return (
    <>
      <ToastContainer
        position="bottom-left"
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <ErrorBoundary
        fallbackRender={({ error }: { error: unknown }) => (
          <div
            className="d-flex flex-column align-items-center justify-content-center"
            style={{ height: "100vh" }}
          >
            <h2>Something went wrong.</h2>
            <pre style={{ color: "red" }}>{error instanceof Error ? error.message : String(error)}</pre>
            <button
              className="btn btn-primary mt-3"
              onClick={() => window.location.reload()}
            >
              Reload
            </button>
          </div>
        )}
      >
        <Suspense
          fallback={
            <div
              className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
              style={{ zIndex: 1050 }}
            >
              <div
                className="spinner-border text-primary"
                role="status"
                style={{ width: "3rem", height: "3rem" }}
              >
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          }
        >
          <ModalUIProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/evidence" element={<EvidencePage />} />
              <Route path="/deepmath" element={<DeepMathPage />} />
              <Route path="/dead-channels" element={<DeadChannelsPage />} />
              <Route path="/how-reviewers-read" element={<ReviewersReadPage />} />
              <Route path="/manifesto" element={<ManifestoPage />} />
              <Route path="/articles" element={<ArticlesPage />} />
              <Route path="/lunar-fire-safety" element={<LunarFirePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ModalUIProvider>
        </Suspense>

        <ScrollTopBehaviour />
        <GlobaleffectProvider />
      </ErrorBoundary>
    </>
  );
}

export default App;
