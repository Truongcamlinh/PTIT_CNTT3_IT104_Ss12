import React from "react";
type User = {
  firstName: string;
  lastName: string;
};
function Ex05() {
  const user: User = {
    firstName: "Nguyễn Văn",
    lastName: "Nam",
  };
  function formatName(user: User): string {
    return `${user.firstName} ${user.lastName}`;
  }
  return (
    <div>
      <h1>Xin chào, {formatName(user)}!</h1>
    </div>
  );
}

export default Ex05;
