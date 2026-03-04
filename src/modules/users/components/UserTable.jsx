import Table from "../../../components/ui/Table";

export default function UserTable({ users }) {
    const headers = ["ID", "Name", "Email", "Role"];

    const renderRow = (user, index) => (
        <tr key={user.id || index}>
            <td className="px-6 py-4 whitespace-nowrap">{user.id}</td>
            <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
            <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
            <td className="px-6 py-4 whitespace-nowrap">{user.role || 'User'}</td>
        </tr>
    );

    return <Table headers={headers} data={users} renderRow={renderRow} />;
}
