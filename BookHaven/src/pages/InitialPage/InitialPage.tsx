import React from 'react';
import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { Button } from 'pvs-design-system';
import EmailList from 'components/EmailList/EmailList';

const Container = styled.div(() => ({
  maxWidth: '1200px',
  margin: 'auto',
}));

const InitialPage: React.FC = () => (
  <>
    <Link to="/form" id="link_to_form_page">
      <Button id="button_to_form_page" color="secondary">
        Go to a form validation example
      </Button>
    </Link>
    <Container>
      <EmailList />
    </Container>
  </>
);

export default InitialPage;
