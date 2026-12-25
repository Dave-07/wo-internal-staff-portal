import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";
import Uploader from "../data/Uploader";
import { useUser } from "../features/authentication/useUser"; // same import as in ProtectedRoute
import { OWNER_ID } from "../utils/constants";

const StyledSidebar = styled.aside`
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);

  grid-row: 1 /-1;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;
`;

export default function Sidebar() {
  const { user } = useUser();
  const isOwner = user?.id === OWNER_ID;
  return (
    <StyledSidebar>
      <Logo />
      <MainNav />
      {isOwner && <Uploader />}
    </StyledSidebar>
  );
}
