import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import HeadingWithLogo from '../components/typography/HeadingWithLogo';
import Button from '../components/buttons/Button';
import { FormGroup } from '../components/forms/FormGroup';
import { Label } from '../components/forms/Label';
import { Input } from '../components/forms/Input';
import { Form } from '../components/forms/Form';
import RelativeWrapper from '../components/layout/RelativeWrapper';
import useScrollToTopOnPageLoad from '../hooks/useScrollToTopOnPageLoad';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useScrollToTopOnPageLoad();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <RelativeWrapper>
      <Container
        fullHeight
        flexDirection="column"
        justifyContent="center"
        contentCenteredMobile
        alignItems="center"
        padding="6rem 2rem 2rem 2rem"
      >
        <Form onSubmit={handleSubmit}>
          <HeadingWithLogo textCentered hideIconOnMobile={false}>
            Forgot Password
          </HeadingWithLogo>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <p style={{ marginBottom: '1.5rem', color: '#21a68e', fontWeight: '500' }}>
                If an account with <strong>{email}</strong> exists, you'll receive a reset link shortly.
              </p>
              <Button as={Link} to="/login" primary>
                Back to Login
              </Button>
            </div>
          ) : (
            <>
              <p style={{ marginBottom: '1.25rem', fontSize: '0.95rem', opacity: 0.8 }}>
                Enter your email address and we'll send you a link to reset your password.
              </p>
              <FormGroup>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  autoComplete="email"
                />
              </FormGroup>
              <Button type="submit" primary>
                Send Reset Link
              </Button>
              <Button as={Link} to="/login" secondary style={{ marginTop: '1rem' }}>
                Back to Login
              </Button>
            </>
          )}
        </Form>
      </Container>
    </RelativeWrapper>
  );
};

export default ForgotPassword;
