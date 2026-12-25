import styled from "styled-components";
import SignupForm from "../features/authentication/SignupForm";
import { Link } from "react-router-dom";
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

export default function Signup() {
  return (
    <LogoutLayout>
      <SignupForm />
      <p>
        Already registered?{" "}
        <Button variation="secondary" size="small">
          <Link to="/login">Log in</Link>
        </Button>
      </p>
    </LogoutLayout>
  );
}
