import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import usePasswordConfirmSync from "../../hooks/usePasswordConfirmSync";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useRef, useState } from "react";
import useSignup from "./useSignup";
import { HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";
import SpinnerMini from "../../ui/SpinnerMini";
import styled from "styled-components";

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

function SignupForm({ callBackOnSubmit, children }) {
  const {
    register,
    formState,
    getValues,
    handleSubmit,
    watch,
    trigger,
    reset,
  } = useForm();
  const validPasswordFormat =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9])/;
  const validEmailFormat = /\S+@\S+\.\S+/;
  const [captchaToken, setCaptchaToken] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const captchaRef = useRef(null);
  const { signup, isSigningUp } = useSignup();
  const { errors } = formState;

  usePasswordConfirmSync({ watch, getValues, trigger });

  function onSubmiSignupForm(data) {
    signup(
      { ...data, captchaToken },
      {
        onSuccess: () => {
          reset();
          callBackOnSubmit?.();
        },
        onSettled: () => {
          captchaRef.current?.resetCaptcha();
          setCaptchaToken(null);
        },
      },
    );
  }

  return (
    <Form onSubmit={handleSubmit(onSubmiSignupForm)}>
      <FormRow label="Full name" error={errors?.fullName?.message}>
        <Input
          type="text"
          id="fullName"
          disabled={isSigningUp}
          {...register("fullName", {
            required: "This field is requiered",
            minLength: {
              value: 2,
              message: "Password length is minimun 2 characters",
            },
          })}
        />
      </FormRow>

      <FormRow label="Email address" error={errors?.email?.message}>
        <Input
          type="email"
          id="email"
          disabled={isSigningUp}
          {...register("email", {
            required: "This field is requiered",
            pattern: {
              value: validEmailFormat,
              message: "Please provide a valid email address",
            },
          })}
        />
      </FormRow>

      <FormRow
        label="Password (min 12 characters)"
        error={errors?.password?.message}
      >
        <InputPasswordWrapper>
          <Input
            type={showPassword ? "text" : "password"}
            id="password"
            disabled={isSigningUp}
            {...register("password", {
              required: "This field is required",
              validate: {
                notCommon: (value) => value !== "012345678910" || "Too common",
              },
              minLength: {
                value: 12,
                message: "Password must be at least 12 characters",
              },
              pattern: {
                value: validPasswordFormat,
                message:
                  "Password must include lowercase, uppercase, a number, and a special character",
              },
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

      <FormRow label="Repeat password" error={errors?.passwordConfirm?.message}>
        <Input
          type={showPassword ? "text" : "password"}
          id="passwordConfirm"
          disabled={isSigningUp}
          {...register("passwordConfirm", {
            required: "This field is requiered",
            validate: {
              matches: (value) =>
                value === getValues("password") || "Passwords need to match",
            },
          })}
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
        <Button
          variation="secondary"
          type="reset"
          disabled={isSigningUp}
          onClick={reset}
        >
          Cancel
        </Button>
        <Button disabled={!captchaToken || isSigningUp}>
          {" "}
          {isSigningUp ? <SpinnerMini /> : (children ?? "Create new user")}
        </Button>
      </FormRow>
    </Form>
  );
}

export default SignupForm;
