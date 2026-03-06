import React from 'react';
import { describe, it, expect } from 'vitest';
import { screen, render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { store } from 'store';
import ThemeProvider from 'theme/ThemeProvider';
import makeMockServer from 'server';
import AddEmailForm from './AddEmailForm';

const router = createBrowserRouter([
  {
    path: '/',
    element: <AddEmailForm />,
  },
]);

const TestedComponent = () => (
  <Provider store={store}>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </Provider>
);

describe('AddEmailForm component', () => {
  let server;

  beforeAll(() => {
    server = makeMockServer({ environment: 'test' });
  });

  afterAll(() => {
    server.shutdown();
  });

  it('renders AddEmailForm component', () => {
    render(<TestedComponent />);
    const emailLabel = screen.getByLabelText('Email');
    const emailInput = screen.getByPlaceholderText('Your email');
    const submitBtn = screen.getByText('Submit');

    expect(emailLabel).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(submitBtn).toBeInTheDocument();
  });

  it('matches snapshot', () => {
    const { asFragment } = render(<TestedComponent />);
    expect(asFragment()).toMatchSnapshot();
  });
});
