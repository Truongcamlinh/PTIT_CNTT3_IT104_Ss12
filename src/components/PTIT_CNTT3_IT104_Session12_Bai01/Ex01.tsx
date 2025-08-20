import React from "react";

function Ex01() {
  const listCourse: string[] = ["HTML", "CSS", "JavaScript", "ReactJs"];

  const renderCourses = () => {
    const items = [];
    for (let i = 0; i < listCourse.length; i++) {
      items.push(<li key={i}>{listCourse[i]}</li>);
    }
    return items;
  };

  return (
    <div>
      <ol>
        {renderCourses()}
      </ol>
    </div>
  );
}

export default Ex01;