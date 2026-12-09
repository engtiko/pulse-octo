import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import posthog from 'posthog-js';
import App from './App.tsx';
import { LanguageProvider } from './context/LanguageContext';
import { ProjectsProvider } from './context/ProjectsContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { registerPulseOctoWebMcpTools } from './utils/webMcp';
import './index.css';

// Initialize PostHog once at app entry; other modules `import posthog from 'posthog-js'`
const metaEnv = (import.meta as unknown as { env?: Record<string, string | boolean | undefined> }).env;
const posthogToken = (metaEnv?.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN as string | undefined)?.trim();
const posthogHost = (metaEnv?.VITE_PUBLIC_POSTHOG_HOST as string | undefined)?.trim();
if (posthogToken) {
  posthog.init(posthogToken, {
    ...(posthogHost ? { api_host: posthogHost } : {}),
    defaults: '2025-05-24',
    // Autocapture uncaught errors (window.onerror / unhandledrejection) as $exception events
    capture_exceptions: true,
  });
} else if (metaEnv?.DEV) {
  throw new Error(
    'VITE_PUBLIC_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_PUBLIC_POSTHOG_PROJECT_TOKEN is configured',
  );
}

// Register WebMCP tools immediately on page load for in-browser AI agents
registerPulseOctoWebMcpTools();

// Calculate and update --vh CSS custom property on the html element for mobile viewports
const updateVh = () => {
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
};
updateVh();
window.addEventListener('resize', updateVh, { passive: true });
window.addEventListener('orientationchange', updateVh, { passive: true });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <LanguageProvider>
            <ProjectsProvider>
              <ToastProvider>
                <App />
              </ToastProvider>
            </ProjectsProvider>
          </LanguageProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  </StrictMode>,
);
