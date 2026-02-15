import { useState } from "react";
import Input from "./Input";
import useInput from "../hooks/useInput";
import { hasMinLength, isEmail } from "../util/validation";

export default function LoginWithCustomHook() {

  const handleSubmit = (e) => {
    e.preventDefault();
    if (invalidEmail || formInput.email == '') {
      setInvalidMail(true)
      return;
    }
    console.log(formInput);
  }

  const {
    value: emailValue,
    onBlur: onEmailBlur,
    onChange: onEmailChange,
    onClick: onEmailClick,
    error: emailError } = useInput('', 'Please Enter Valid Email', isEmail);

  const {
    value: passwordValue,
    onBlur: onPasswordBlur,
    onChange: onPasswordChange,
    onClick: onPasswordClick,
    error: passwordError } = useInput('', 'Password length must be greater thean 8', (val) => hasMinLength(val, 8));

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input label='email' id='email' error={emailError}
          value={emailValue}
          onBlur={onEmailBlur}
          onClick={onEmailClick}
          onChange={onEmailChange} />

        <Input label='password' id='password' error={passwordError}
          value={passwordValue}
          type='password'
          onBlur={onPasswordBlur}
          onClick={onPasswordClick}
          onChange={onPasswordChange} />

      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
