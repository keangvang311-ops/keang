import { useState, useEffect } from "react";
function StateVsStorageCounter() {
    const [memoryCount, setMemoryCount] = useState(0);
    const getInitialCount = () => {
        const saved = localStorage.getItem("storedCount");
        return saved ? parseInt(saved, 10) : 0;
    };
    const [storedCount, setStoredCount] = useState(() => getInitialCount());
    useEffect(() => {
        localStorage.setItem("storedCount", storedCount);
    }, [storedCount]);
    return (
        <div style={{ display: "flex", gap: "2rem", padding: "2rem" }}>
            {/* useState only */}
            <div style={boxStyle}>
                <h3>useState Only</h3>
                <p>Count: {memoryCount}</p>
                <button onClick={() => setMemoryCount(memoryCount + 1)}>
                    Increase </button>
                <p style={noteStyle}>Value resets when you refresh the page.</p>
            </div>

            <div style={boxStyle}>
                <h3>useState + localStorage</h3>
                <p>Count: {storedCount}</p>
                <button onClick={() => setStoredCount(storedCount + 1)}>
                    Increase
                </button>
                <p style={noteStyle}>Value is saved even after refreshing.</p>
            </div>
        </div>
    );
}
const boxStyle = {
    border: "1px solid #ccc",
    padding: "1rem",
    width: "250px",
};
const noteStyle = {
    fontSize: "0.85rem",
    color: "gray",
    marginTop: "0.5rem",
};
export default StateVsStorageCounter;