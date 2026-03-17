function Modal({ isOpen, onClose, name }) {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex
items-center justify-center">
            <div className="bg-white p-4 min-w-[200px] rounded
shadow">
                < h2 className=" text - xl font - semibold mb - 2 " > User
                    Name</h2>
                <p className="mb-4">{name}</p>
                <button
                    onClick={onClose}

                    className="bg-blue-500 hover:bg-blue-600 text-white px-
4 py-2 rounded"

                >
                    Close
                </button>
            </div>
        </div>
    );
}
export default Modal;