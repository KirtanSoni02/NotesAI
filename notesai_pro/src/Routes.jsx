import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AIInsightsPanel from './pages/ai-insights-panel';
import SearchResults from './pages/search-results';
import NotesDashboard from './pages/notes-dashboard';
import NoteEncryptionSetup from './pages/note-encryption-setup';
import EncryptedNoteUnlock from './pages/encrypted-note-unlock';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<NotesDashboard />} />
        <Route path="/ai-insights-panel" element={<AIInsightsPanel />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/notes-dashboard" element={<NotesDashboard />} />
        <Route path="/note-encryption-setup" element={<NoteEncryptionSetup />} />
        <Route path="/encrypted-note-unlock" element={<EncryptedNoteUnlock />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
