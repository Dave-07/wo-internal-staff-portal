import styled from "styled-components";
import logoLight from "../assets/logo-light.png";
import logoDark from "../assets/logo-dark.png";
import { useDarkMode } from "../context/DarkModeContext";

const StyledLogo = styled.div`
  text-align: center;
`;

const Img = styled.img`
  height: 9.6rem;
  width: auto;
`;

function Logo() {
  const { isDarkMode } = useDarkMode();

  const srcPath = isDarkMode ? logoDark : logoLight;
  return (
    <StyledLogo>
      <Img src={srcPath} alt="Logo" />
    </StyledLogo>
  );
}

export default Logo;
