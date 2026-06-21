    import {useState, useEffect} from 'react';
    import { Link } from 'react-router-dom'

    function ReviewUseEffect() {

        const [count, setCount] = useState(0);
        const [color,setColor] = useState('green');

        useEffect(() => {
            document.title = `Count: ${count} ${color}`;
        }, [count, color]);

        function AddCount(){
            setCount(count => count + 1)
            console.log("AddCount called");
        }

        function SubtractCount(){
            setCount(count => count - 1)
            console.log("SubtractCount called");
        }

        function ChangeColor(){
            setColor(color => color === "green" ? "red" : "green")
            console.log("ChangeColor called");
        }

        return (<>
            <h1>Click to Count</h1>
            <p style={{ color: color }}>Count: {count}</p>
            <button onClick={AddCount}>Add</button><br/>
            <button onClick={SubtractCount}>Subtract</button><br/>
            <button onClick={ChangeColor}>Change Color</button><br/>
            <Link to="/">Go back to Home</Link>
        </>);
    }

    export default ReviewUseEffect;