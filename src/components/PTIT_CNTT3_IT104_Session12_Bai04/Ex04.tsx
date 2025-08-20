
function Ex04() {
  const boxColor = (color: string): object => {
    const boxStyle = {
      width: "100px",
      height: "100px",
      backgroundColor: color,
      border: "1px solid #333",
      margin: "10px auto",
      };
      return boxStyle;
  };
    return (
        <div style={{ display: "flex" , gap: 20}}>
      <div style={boxColor("pink")}></div>
      <div style={boxColor("puple")}></div>
      <div style={boxColor("black")}></div>
      <div style={boxColor("green")}></div>
    </div>
  );
}

export default Ex04;
