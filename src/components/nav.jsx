import NavItem from "./navItem";
function Nav() {
  let navItems = ["Home", "About", "service", "Contact"];
  return (
    <ul className="nav_cont">
      {navItems.map((item) => {
        return <NavItem val={item} key={item}></NavItem>;
      })}
    </ul>
  );
}
export default Nav;
