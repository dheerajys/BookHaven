import validateLoginForm from './validateForm';

const mockValidLoginForm = {
  email: 'test@example.com',
};

const mockInvalidEmailLoginForm = {
  email: 'invalid-email',
};

describe('validateForm', () => {
  it('validates a valid form', () => {
    const errors = validateLoginForm(mockValidLoginForm);
    expect(errors).toEqual({});
  });

  it('validates an invalid email form', () => {
    const errors = validateLoginForm(mockInvalidEmailLoginForm);
    expect(errors.email).toEqual('Invalid email address');
  });

  it('validates an empty form', () => {
    const errors = validateLoginForm({ email: '' });
    expect(errors.email).toEqual('Required');
  });
});
