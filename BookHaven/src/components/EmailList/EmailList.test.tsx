import React from 'react';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Provider } from 'react-redux';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import ThemeProvider from 'theme/ThemeProvider';
import { store } from 'store';
import makeMockServer from 'server';
import EmailList from './EmailList';

const router = createBrowserRouter([
  {
    path: '/',
    element: <EmailList />,
  },
]);

const TestedComponent = () => (
  <Provider store={store}>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </Provider>
);

describe('EmailList()', () => {
  let server;

  beforeAll(() => {
    server = makeMockServer({ environment: 'test' });
  });

  afterAll(() => {
    server.shutdown();
  });

  it('should render EmailList component', () => {
    render(<TestedComponent />);
    const heading = screen.getByText('Email list');
    const loadingText = screen.getByText('Loading...');

    expect(heading).toBeInTheDocument();
    expect(loadingText).toBeInTheDocument();
  });

  it('should match snapshot', () => {
    const { asFragment } = render(<TestedComponent />);
    expect(asFragment()).toMatchSnapshot();
  });
});
