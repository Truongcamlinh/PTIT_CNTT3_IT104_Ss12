import ActionButtons from "./ActionButtons";

type User = {
  id: number;
  name: string;
  dob: string;
  gender: string;
  address: string;
};

type Props = {
  user: User;
  index: number;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

const UserTableRow = ({ user, index, onEdit, onDelete }: Props) => {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{user.name}</td>
      <td>{user.dob}</td>
      <td>{user.gender}</td>
      <td>{user.address}</td>
      <td>
        <ActionButtons 
          onEdit={() => onEdit(user.id)} 
          onDelete={() => onDelete(user.id)} 
        />
      </td>
    </tr>
  );
};

export default UserTableRow;
