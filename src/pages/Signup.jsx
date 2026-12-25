import styled from "styled-components";
import SignupForm from "../features/authentication/SignupForm";
import { Link, useNavigate } from "react-router-dom";
import Button from "../ui/Button";

const LogoutLayout = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: min(32rem, 100%);
  align-content: center;
  justify-content: center;
  gap: 3.2rem;
  background-color: var(--color-grey-50, #f9fafb);
  padding: 3.2rem 2.4rem;

  & form > div {
    grid-template-columns: 1fr;
    gap: 0.6rem;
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
  min-width: 42rem;
  max-width: 42rem;
  width: 100%;
`;

export default function Signup() {
  const navigate = useNavigate();
  return (
    <LogoutLayout>
      <Card>
        <SignupForm
          callBackOnSubmit={() => navigate("/login", { replace: true })}
        >
          Sign up
        </SignupForm>
        <p>
          Already registered?{" "}
          <Button as={Link} variation="secondary" size="small" to="/login">
            Log in
          </Button>
        </p>
      </Card>
    </LogoutLayout>
  );
}
