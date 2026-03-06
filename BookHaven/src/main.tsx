import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from 'store';
import ThemeProvider from 'theme/ThemeProvider';
import makeMockServer from './server';
import App from './App';

if (process.env.NODE_ENV === 'development') {
  makeMockServer({ environment: 'development' });
}

ReactDOM.createRoot(document.getElementById('spaRootContainer')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <ThemeProvider>
        <Suspense>
          <App />
        </Suspense>
      </ThemeProvider>
    </Provider>
  </React.StrictMode>
);
