import { useState } from "react"

function Counter(){
    const[count,setCount]=useState(0);

    function incrementHandler(){
        if (count<20){
            setCount(count+5);
        }
    }

    function decrementHandler(){
        if(count>0){
            setCount(count-5);
        }
    }

    function resetHandler(){
        setCount(0);
    }

    return(
        <div className="counter-box">
            <h1> {count}</h1>

            <button onClick={incrementHandler}>Increment</button>
            <button onClick={decrementHandler}>Decrement</button>
            <button onClick={resetHandler}>Reset</button>

            {
                count>=20&&<h2 className="message">
                    <p>Maximum limit reached</p>

                </h2>
            }
        </div>
    )
}

export default Counter;