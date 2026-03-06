import REG_EXP from 'constants/regexp';
import LoginFormFields from 'types/LoginFormFields';

const validateLoginForm = (values: LoginFormFields) => {
  const errors: Partial<LoginFormFields> = {};
  const { email } = values;
  if (!email) {
    errors.email = 'Required';
  } else if (!REG_EXP.email.test(email)) {
    errors.email = 'Invalid email address';
  }

  return errors;
};

export default validateLoginForm;
