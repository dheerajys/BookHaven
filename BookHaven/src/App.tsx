import React, { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const InitialPage = lazy(() => import('pages/InitialPage/InitialPage'));
const FormPage = lazy(() => import('pages/FormPage/FormPage'));
const ErrorPage = lazy(() => import('pages/ErrorPage/ErrorPage'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <InitialPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: '/form',
    element: <FormPage />,
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
