import { useState } from "react";


function useInput(defaultValue, errorMessage, func) {
    const [initialValue, setInitialValue] = useState(defaultValue)
    const [isEdited, setIsEdited] = useState(false);
    const [error, setError] = useState('')

    function onChange(e) {
        setInitialValue(e.target.value)
    }

    function onBlur() {
        setIsEdited(true);
        if (isEdited == false && !func(initialValue)) {
            setError(errorMessage)
        }
    }

    function onClick() {
        setError('');
        setIsEdited(false)
    }

    return {
        value: initialValue,
        onBlur,
        onChange,
        onClick,
        error
    }

}

export default useInput;