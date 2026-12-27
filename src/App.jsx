import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CursorProvider } from './hooks/useCursor';
import { PageTransitionProvider } from './hooks/usePageTransition';
import SmoothScroll from './components/SmoothScroll';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Work from './pages/Work';
import ProjectDetails from './pages/ProjectDetails';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function renderRouteTree(location, isOutgoing) {
  return (
    <Routes location={location}>
      <Route path="/" element={<Home isOutgoing={isOutgoing} />} />
      <Route path="/work" element={<Work isOutgoing={isOutgoing} />} />
      <Route path="/work/:slug" element={<ProjectDetails isOutgoing={isOutgoing} />} />
      <Route path="/services" element={<Services isOutgoing={isOutgoing} />} />
      <Route path="/about" element={<About isOutgoing={isOutgoing} />} />
      <Route path="/contact" element={<Contact isOutgoing={isOutgoing} />} />
      <Route path="*" element={<NotFound isOutgoing={isOutgoing} />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CursorProvider>
        <PageTransitionProvider>
          <SmoothScroll>
            {/* Persistent Camera Focus Cursor & Fixed Editorial Navbar outside page transitions */}
            <CustomCursor />
            <Navbar />

            {/* Cinematic Bottom-to-Top Route Transition Stage */}
            <PageTransition renderRoutes={renderRouteTree} />
          </SmoothScroll>
        </PageTransitionProvider>
      </CursorProvider>
    </BrowserRouter>
  );
}
