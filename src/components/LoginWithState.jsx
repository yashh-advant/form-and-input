import { useState } from "react";

export default function Login() {

  const [formInput, setFormInput] = useState({
    email: '',
    password: ''
  })
  const [invalidEmail, setInvalidMail] = useState(false);
  const [edited, setEdited] = useState({
    email: false,
    password: false
  })

  const handleBlur = (identifier) => {
    setEdited(prev => ({
      ...prev,
      [identifier]: true
    }))
    if ((edited.email == false) && !formInput.email.includes('@')) {
      setInvalidMail(true)
    }
  }

  const handleInputChange = (identifier, value) => {
    setFormInput(prev => ({
      ...prev,
      [identifier]: value
    }))
  }

  // let invalidEmail = false;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (invalidEmail || formInput.email == '') {
      setInvalidMail(true)
      return;
    }
    console.log(formInput);
  }

  const handleOnClick = (identifier) => {
    setEdited(prev => { return { ...prev, [identifier]: false } })
    setInvalidMail(false);
  }



  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <div className="control no-margin">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" name="email"
            value={formInput.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onClick={() => handleOnClick('email')}
            onBlur={() => handleBlur('email')}
          />
          <div className="control-error">{invalidEmail && <p>Enter valid E-mail</p>}</div>
        </div>


        <div className="control no-margin">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" name="password" onChange={(e) => handleInputChange('password', e.target.value)} />
        </div>
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
