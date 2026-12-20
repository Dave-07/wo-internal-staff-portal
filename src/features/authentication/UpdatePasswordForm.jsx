import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import useUpdateUser from "./useUpdateUser";
import { useState } from "react";
import styled from "styled-components";
import { HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";

const InputPasswordWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;

  & > input {
    width: 100%;
    padding-right: 3.6rem;
  }
`;

const TogglePasswordButton = styled.span`
  position: absolute;
  right: 0.8rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: 0.4rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--color-grey-500);

  &:hover:not(:disabled) {
    color: var(--color-grey-700);
  }
`;

function UpdatePasswordForm() {
  const { register, handleSubmit, formState, getValues, reset } = useForm();
  const [showPassword, setShowPassword] = useState(false);

  const validPasswordFormat =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9])/;

  const { errors } = formState;

  const { updateUser, isUpdating } = useUpdateUser();

  function onSubmitUpdateUser({ currentPassword, password }) {
    updateUser({ currentPassword, password }, { onSuccess: () => reset() });
  }

  return (
    <Form onSubmit={handleSubmit(onSubmitUpdateUser)}>
      <FormRow
        label="Current password"
        error={errors?.currentPassword?.message}
      >
        <InputPasswordWrapper>
          <Input
            type={showPassword ? "text" : "password"}
            id="currentPassword"
            autoComplete="current-password"
            disabled={isUpdating}
            {...register("currentPassword", {
              required: "This field is required",
            })}
          />
          <TogglePasswordButton
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? <HiOutlineEyeSlash /> : <HiOutlineEye />}
          </TogglePasswordButton>
        </InputPasswordWrapper>
      </FormRow>

      <FormRow
        label="Password (min 12 characters)"
        error={errors?.password?.message}
      >
        <Input
          type={showPassword ? "text" : "password"}
          id="password"
          autoComplete="new-password"
          disabled={isUpdating}
          {...register("password", {
            required: "This field is required",
            validate: {
              notCommon: (value) => value !== "012345678910" || "Too common",
            },
            minLength: {
              value: 12,
              message: "Password needs a minimum of 12 characters",
            },
            pattern: {
              value: validPasswordFormat,
              message:
                "Password must include lowercase, uppercase, a number, and a special character",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Confirm password"
        error={errors?.passwordConfirm?.message}
      >
        <Input
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          id="passwordConfirm"
          disabled={isUpdating}
          {...register("passwordConfirm", {
            required: "This field is required",
            validate: (value) =>
              getValues().password === value || "Passwords need to match",
          })}
        />
      </FormRow>
      <FormRow>
        <Button onClick={reset} type="reset" variation="secondary">
          Cancel
        </Button>
        <Button disabled={isUpdating}>Update password</Button>
      </FormRow>
    </Form>
  );
}

export default UpdatePasswordForm;
