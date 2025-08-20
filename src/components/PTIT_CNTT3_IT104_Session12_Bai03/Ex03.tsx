import React from "react";

const UserInfo = () => {
  const user = {
    name: "Trương Hà Cẩm Linh",
    gender: "Nữ",
    dob: "03/03/2024",
    email: "tcl@gmail.com",
    address: "Hà Nội",
  };

  return (
    <div>
      <h3>Thông tin cá nhân</h3>
      <ul>
        <li>Họ và tên: <strong>{user.name}</strong></li>
        <li>Giới tính: <strong>{user.gender}</strong></li>
        <li>Ngày sinh: <strong>{user.dob}</strong></li>
        <li>Email: <strong>{user.email}</strong></li>
        <li>Địa chỉ: <strong>{user.address}</strong></li>
      </ul>
    </div>
  );
};

export default UserInfo;
