import React from 'react';
import styled from '@emotion/styled';
import { Link, useRouteError } from 'react-router-dom';
import { Button, Typography } from 'pvs-design-system';

const Container = styled.div(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
}));

const ErrorPage: React.FC = () => {
  const error = useRouteError();

  return (
    <Container>
      <Typography variant="h1" marginBottom={2}>
        Page not found
      </Typography>
      <Typography variant="p-md">
        Sorry, an unexpected error has occurred.
      </Typography>
      <Typography variant="p-md" marginBottom={2}>
        Details:{' '}
        {(error as Error)?.message ||
          (error as { statusText?: string })?.statusText}
      </Typography>
      <Link to="/" id="link_to_home_page">
        <Button id="button_to_home_page" color="primary">
          Go to home page
        </Button>
      </Link>
    </Container>
  );
};

export default ErrorPage;
