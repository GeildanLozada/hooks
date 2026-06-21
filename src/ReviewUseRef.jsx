import {useState, useEffect, useRef} from 'react';
import { Link } from 'react-router-dom'

function ReviewUseRef() {

    const [inputValue, setInputValue] = useState("");
  const previousInputValue = useRef("");
  const [display, setDisplay] = useState("");

useEffect(() => {
    setDisplay(previousInputValue.current); // display the previous value
    previousInputValue.current = inputValue; // update the ref to the current value for the next render
  }, [inputValue]);

    return (<>
             <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      {/* display the current value */}
      <h2>Current Value: {inputValue}</h2> 
      
        {/* display the previous value */}
      <h2>Previous Value: {display}</h2>
            <Link to="/">Go back to Home</Link>

        </>);
}
 export default ReviewUseRef;