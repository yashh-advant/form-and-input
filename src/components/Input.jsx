import React from 'react'

function Input({ label, id, error, ...props }) {
    return (
        <div className="control no-margin">
            <label htmlFor={label}>{label}</label>
            <input id={label} {...props} />
            <div className="control-error">{error && <p>{error}</p>}</div>
        </div>
    )
}

export default Input