import toast from "react-hot-toast";
import useLogout from "./useLogout";
import ButtonIcon from "../../ui/ButtonIcon";
import SpinnerMini from "../../ui/SpinnerMini";
import { HiArrowRightEndOnRectangle } from "react-icons/hi2";

export default function Logout() {
  const { logout, isLoggingOut } = useLogout();

  return (
    <ButtonIcon onClick={() => logout()} disabled={isLoggingOut}>
      {isLoggingOut ? <SpinnerMini /> : <HiArrowRightEndOnRectangle />}
    </ButtonIcon>
  );
}
