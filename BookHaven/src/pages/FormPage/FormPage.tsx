import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Typography } from 'pvs-design-system';
import AddEmailForm from 'components/AddEmailForm/AddEmailForm';

const FormPage: React.FC = () => {
  return (
    <>
      <Link to="/" id="link_to_initial_page">
        <Button id="button_to_initial_page" color="secondary">
          Go back
        </Button>
      </Link>
      <Typography variant="h1" marginTop="16px" textAlign="center">
        Form example
      </Typography>
      <AddEmailForm />
    </>
  );
};

export default FormPage;
