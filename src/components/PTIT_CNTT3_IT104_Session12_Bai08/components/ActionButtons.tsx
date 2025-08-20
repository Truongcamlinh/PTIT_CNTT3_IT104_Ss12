type ActionButtonsProps = {
  onEdit: () => void;
  onDelete: () => void;
};

const ActionButtons = ({ onEdit, onDelete }: ActionButtonsProps) => {
  return (
    <>
      <button className="btn btn-edit" onClick={onEdit}>Sửa</button>
      <button className="btn btn-delete" onClick={onDelete}>Xóa</button>
    </>
  );
};

export default ActionButtons;
