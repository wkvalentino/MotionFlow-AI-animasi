import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prevent benign media play/pause interruption errors from crashing or surfacing as unhandled exceptions
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    if (
      reason &&
      (reason.name === 'AbortError' ||
        (typeof reason.message === 'string' &&
          reason.message.includes('The play() request was interrupted by a call to pause')))
    ) {
      event.preventDefault();
    }
  });
}

createRoot(document.getElementById('root')!).render(<App />);

