import{useState}from "react"


function CounterComparison(){
    let normalCount = 0;
    const [stateCount, setStateCount] = useState(0);

   return (
<div style={{ padding: "2rem", fontFamily: "Arial" }}>
<h2>State vs Variable Counter</h2>
<div style={boxStyle}>
<h3>Normal Variable</h3>
<p>Count: {normalCount}</p>
<button
onClick={() => {
normalCount += 1;
}}
>
Increase Normal Variable
</button>
<p style={{ fontSize: "0.9rem", color: "gray" }}>
(Won’t update the number above unless you reload)
</p>
<button
onClick={() => {
alert(`Normal count is now ${normalCount}`);
}}
>
Check Normal Variable
</button>
</div>
<div style={boxStyle}>
<h3>React useState</h3>
<p>Count: {stateCount}</p>
<button onClick={() => setStateCount(stateCount + 1)}>
Increase State
</button>
<p style={{ fontSize: "0.9rem", color: "gray" }}>
(Updates immediately on screen)
</p>
</div>
</div>
);
}
const boxStyle = {
border: "1px solid #ccc",
padding: "1rem",
marginBottom: "1.5rem",
width: "300px",
};
export default CounterComparison;