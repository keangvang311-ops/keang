function UserCard1({
    user,onClick
}) {
    return(
        <div
        onClick={()=> onClick(user)}
        className = "border border-gray-300 p-4 mb-4 cursor-pointer"
        > 
          <h3 className="text-lg font-semibold">{user.name}</h3>
            <p className="text-gray-600">Click for more info </p>
         </div>
    );

}
export default UserCard1;