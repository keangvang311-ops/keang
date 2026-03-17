function UserCard({ user, onClick }) {
  return (
    <div onClick={() => onClick(user)} style={cardStyle}>
      <h3>{user.name}</h3>
      <p>Click for more info</p>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  padding: "1rem",
  marginBottom: "1rem",
  cursor: "pointer",
};

export default UserCard;
