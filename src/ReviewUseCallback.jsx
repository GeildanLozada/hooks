import React, { useState, useCallback } from 'react';
import { Link } from 'react-router-dom'


const Button = React.memo(({ onClick, children, color }) => {
    console.log(`${children} RENDERED`);
    return (
        <button 
            onClick={onClick}
            style={{ 
                backgroundColor: color, 
                margin: '5px',
                padding: '10px'
            }}
        >
            {children}
        </button>
    );
});

function ReviewUseCallback() {
    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    
//  With useCallback it will only re-render the button that is clicked
    const handleClick1 = useCallback(() => {
    setCount1(count1 + 1);
    console.log("You click Button 1");
  }, [count1]);

  const handleClick2 = useCallback(() => {
    setCount2(count2 + 1);
    console.log("You click Button 2");
  }, [count2]);

  // Without useCallback it will re-render both buttons when either button is clicked
//   const handleClick1 = () => {
//     setCount1(count1 + 1);
//     console.log("You click Button 1");
//   };

//   const handleClick2 = () => {
//     setCount2(count2 + 1);
//     console.log("You click Button 2");
//   };

    return (<>
            <h2>With useCallback:</h2>
      <p>Count 1: {count1}</p>
      <p>Count 2: {count2}</p>
      <Button onClick={handleClick1} >Button 1</Button>
      <Button onClick={handleClick2} >Button 2</Button><br/>
            <Link to="/">Go back to Home</Link>
    </>);
}

export default ReviewUseCallback;