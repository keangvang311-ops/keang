import { useState } from "react";
import { FaStar } from "react-icons/fa";
function UserInfoPanel({ user, onOpenModal }) {
const [rating, setRating] = useState(0);
return (
<div style={{ background: "#f9f9f9", padding: "1rem" }}>
<h4>{user.name}'s Info</h4>
<p>Email: {user.email}</p>
<p>Age: {user.age}</p>
<div>
{[1, 2, 3, 4, 5].map((num) => (
<FaStar
key={num}
onClick={() => setRating(num)}
color={num <= rating ? "gold" : "gray"}
style={{ cursor: "pointer" }}
/>
))}
</div>

<button onClick={() => onOpenModal(user.name)}>Show
Name in Modal</button>
</div>
);
}
export default UserInfoPanel;