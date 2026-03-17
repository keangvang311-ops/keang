import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import UserCard from "./components/UserCard1";
import InformationPanel from "./components/Information Panel";
import Modal from "./components/Modal";
const users = [
  { id: 1, name: "Alice", email: "alice@example.com", age: 28 },
  { id: 2, name: "Bob", email: "bob@example.com", age: 32 },
];
function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalName, setModalName] = useState("");
  const openModal = (name) => {
    setModalName(name);
    setModalOpen(true);
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">

        <Sidebar />
        <main className="p-4 flex-1">
          {users.map((u) => (
            <UserCard
  key={u.id}
  user={u}
  onClick={() => setSelectedUser(u)}
/>

          ))}
          {selectedUser && (
            <InformationPanel user={selectedUser}
             onOpenModal={openModal}
            />
          )}
        </main>
      </div>
      <Modal isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        name={modalName}
      />
    </div>
  );
}

export default App;