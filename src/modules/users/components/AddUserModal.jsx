import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";
import Input from "../../../components/ui/Input";

export default function AddUserModal({ isOpen, onClose, onAdd }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onAdd({ name: "New User" });
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Add New User">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input placeholder="Full Name" />
                <Input placeholder="Email Address" type="email" />
                <Button block>Create User</Button>
            </form>
        </Modal>
    );
}
