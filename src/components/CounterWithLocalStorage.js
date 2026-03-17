import { useState, useEffect } from "react";
function CounterWithLocalStorage() {
const getInitialCount = () => {
const saved = localStorage.getItem("myCount");
return saved ? parseInt(saved, 10) : 0;
};
const [count, setCount] = useState(getInitialCount);
useEffect(() => {
localStorage.setItem("myCount", count);
}, [count]);
return (
<div style={{ padding: "2rem", textAlign: "center" }}>
<h2>Counter with localStorage</h2>
<p>Count: {count}</p>
<button onClick={() => setCount(count + 1)}>Increase</button>
</div>
);
}
export default CounterWithLocalStorage;