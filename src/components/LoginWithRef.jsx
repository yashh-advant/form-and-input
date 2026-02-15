import { useRef, useState } from "react";

export default function LoginWithRef() {

  const emailRef = useRef();
  const passwordRef = useRef();
  const [validEmail, setValidEmail] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(emailRef.current.value);
    console.log(passwordRef.current.value);
    if (!emailRef.current.value.includes('@')) {
      setValidEmail(false);
      return;
    }
    console.log("Form Submitted");

    setValidEmail(true);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email" ref={emailRef} />
        </div>

        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" ref={passwordRef} />
        </div>
      </div>
      <div className="control-error">{!validEmail && <p>Enter valid mail</p>}</div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
