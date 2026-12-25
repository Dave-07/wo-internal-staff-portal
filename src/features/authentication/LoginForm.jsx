import { useState } from "react";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import Input from "../../ui/Input";
import styled from "styled-components";
import { useRef } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import SpinnerMini from "../../ui/SpinnerMini";
import useSession from "./useSession";
import useLogin from "./useLogin";
import FormRow from "../../ui/FormRow";
import useLogout from "./useLogout";
import { Link } from "react-router-dom";
import { useUser } from "./useUser";

const LoginLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: 48rem;
  max-width: 100%;
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: var(--color-grey-50, #f9fafb);
  padding: 3.2rem 2.4rem;

  @media (max-width: 500px) {
    grid-template-columns: 100%;
  }
`;

const Card = styled.div`
  background-color: var(--color-grey-0, #ffffff);
  border: 1px solid var(--color-grey-100, #f3f4f6);
  border-radius: var(--border-radius-md, 8px);
  padding: 3.2rem 4rem;
  box-shadow: var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1));
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Title = styled.h2`
  font-size: 2rem;
  font-weight: 600;
  text-align: center;
  color: var(--color-grey-800, #1f2937);
  margin-bottom: 0.8rem;
`;

const LoggedInView = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  text-align: center;
`;

const StatusText = styled.p`
  font-size: 1.6rem;
  color: var(--color-grey-700, #374151);

  strong {
    color: var(--color-brand-600, #4f46e5);
  }
`;

const ButtonSecondary = styled(Button)`
  background-color: transparent;
  color: var(--color-grey-600, #4b5563);
  border: 1px solid var(--color-grey-300, #d1d5db);

  &:hover {
    background-color: var(--color-grey-50, #f9fafb);
    color: var(--color-grey-800, #1f2937);
  }
`;

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const captchaRef = useRef(null);

  const { session } = useSession();
  const { login, isLoggingIn } = useLogin();
  const { logout, isLoggingOut } = useLogout();
  const { isLoading, isAuthenticated } = useUser();

  function handleLogin(e) {
    e.preventDefault();
    login(
      { email, password, captchaToken },
      {
        onSettled: () => {
          setEmail("");
          setPassword("");
          captchaRef.current?.resetCaptcha();
          setCaptchaToken(null);
        },
      },
    );
  }

  return (
    <LoginLayout>
      <Card>
        {session ? (
          <LoggedInView>
            <StatusText>
              <strong>Logged in</strong>
            </StatusText>
            <ButtonSecondary
              type="button"
              onClick={() => logout()}
              disabled={isLoggingOut}
            >
              Log out
            </ButtonSecondary>
          </LoggedInView>
        ) : (
          <Form onSubmit={handleLogin}>
            <FormRow>
              <Title>Log in to your account</Title>
            </FormRow>
            <FormRow>
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                autoComplete="username"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </FormRow>
            <FormRow>
              <Input
                type="password"
                placeholder="Password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </FormRow>

            <FormRow>
              <HCaptcha
                sitekey="4a96758a-c386-4892-ba30-77f07a22129e"
                onVerify={setCaptchaToken}
                ref={captchaRef}
              />
            </FormRow>

            <FormRow>
              <Button type="submit" disabled={!captchaToken || isLoggingIn}>
                {isLoggingIn ? <SpinnerMini /> : "Log in"}
              </Button>
            </FormRow>
          </Form>
        )}

        {!isAuthenticated && (
          <p>
            No account?{" "}
            <Button as={Link} to="/signup" variation="secondary" size="small">
              Sign up
            </Button>
          </p>
        )}
      </Card>
    </LoginLayout>
  );
}

export default LoginForm;
