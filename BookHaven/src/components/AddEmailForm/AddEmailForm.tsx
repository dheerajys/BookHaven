import React from 'react';
import styled from '@emotion/styled';
import { useNavigate } from 'react-router-dom';
import { Button, TextField } from 'pvs-design-system';
import { Formik, FormikProps } from 'formik';
import LoginFormFields from 'types/LoginFormFields';
import { useAddNewEmailMutation } from 'api';
import validateLoginForm from './utils/validateForm';

const Form = styled.form(() => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  maxWidth: 'fit-content',
  margin: 'auto',
}));

const AddEmailForm = () => {
  const navigate = useNavigate();
  const [submitForm, { isLoading, isError }] = useAddNewEmailMutation();

  const onSubmit = async (values, { setSubmitting }) => {
    const formData = { email: values.email };
    try {
      await submitForm(formData).unwrap();
      if (!isError) navigate(-1);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{ email: '' }}
      validate={validateLoginForm}
      onSubmit={onSubmit}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        isValid,
      }: FormikProps<LoginFormFields>) => (
        <Form onSubmit={handleSubmit}>
          <div>
            <TextField
              id="email"
              type="email"
              label="Email"
              placeholder="Your email"
              value={values.email}
              error={!!errors.email && touched.email}
              errorMessage={errors.email}
              size="small"
              onChange={handleChange}
              onBlur={handleBlur}
              margin="normal"
            />
          </div>

          <Button
            color="primary"
            type="submit"
            disabled={!isValid}
            isLoading={isLoading}
            aria-label="Submit"
            id="button_submit_add_email_form"
          >
            Submit
          </Button>
        </Form>
      )}
    </Formik>
  );
};

export default AddEmailForm;
