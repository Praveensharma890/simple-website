import Logotitle from "./components/logo";
import Nav from "./components/nav";
import WelcomeMsg from "./components/Welcome";
import HomePara from "./components/HomePara";
import Button from "./components/Button";
import Copyright from "./components/copyright";
import "./App.css";

function App() {
  return (
    <>
      <div className="head_container">
        <Logotitle></Logotitle>
        <Nav></Nav>
      </div>
      <div className="main_container">
        <WelcomeMsg></WelcomeMsg>
        <HomePara></HomePara>
        <div className="button_box">
          <Button val={"Join"}></Button>
          <Button val={"View"}></Button>
        </div>
      </div>
      <div className="foot_container">
        <Logotitle></Logotitle>
        <Copyright></Copyright>
      </div>
    </>
  );
}
export default App;
