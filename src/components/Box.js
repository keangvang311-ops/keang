function Box({title,color}){
    const boxStyle ={
        backgroundColor: color,
        padding: "10px",
        marginBottom:"10px",
        color:'#fff',
        borderRadius:"8px",
    };
    return (
        <>
            <div style={boxStyle}>
                <h2>{title}</h2>
                <p>This is a reusable component with a different background color.  </p>
                <h1>this is my friend</h1>
            </div>
            <div style={boxStyle}>   
                <h2>{title}</h2>
                <p>Hello</p>
            </div>
        </>
    );
}
export default Box;