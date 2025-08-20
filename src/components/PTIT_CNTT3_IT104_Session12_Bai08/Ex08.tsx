import "./components/userTable.css";
import UserTableHeader from "./components/UserTableHeader";
import UserTableRow from "./components/UserTableRow";

const users = [
  { id: 1, name: "Malcolm Lockyer", dob: "21/03/1961", gender: "Nam", address: "New york" },
  { id: 2, name: "Maria", dob: "11/02/1990", gender: "Nữ", address: "London" },
];

const Ex08 = () => {
  const handleEdit = (id: number) => {
    alert("Sửa user ID: " + id);
  };

  const handleDelete = (id: number) => {
    alert("Xóa user ID: " + id);
  };

  return (
    <table className="table-container">
      <UserTableHeader />
      <tbody>
        {users.map((u, i) => (
          <UserTableRow 
            key={u.id} 
            user={u} 
            index={i} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        ))}
      </tbody>
    </table>
  );
};

export default Ex08;
