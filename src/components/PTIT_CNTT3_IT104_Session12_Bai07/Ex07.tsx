import "./components/layout.css";
import Header from "./components/Header";
import Navbar from "./components/Navigation";
import Menu from "./components/Menu";
import Article from "./components/Article";
import Main from "./components/Main";

const UserLayout = () => {
  return (
    <div className="layout">
      <Header />
      <Navbar />
      <div className="body">
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
};

export default UserLayout;
