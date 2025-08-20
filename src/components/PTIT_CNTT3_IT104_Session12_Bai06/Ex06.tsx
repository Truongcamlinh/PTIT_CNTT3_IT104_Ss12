import Header from "./components/Header";
import Menu from "./components/Menu";
import Main from "./components/Main";
import Footer from "./components/Footer";

function AdminIndex() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <Header />

      <div style={{ display: "flex", flex: 1}}>
        <Menu />
        <div style={{display:"flex", flex:1, flexDirection:"column"}}>
          <Main />
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default AdminIndex;
