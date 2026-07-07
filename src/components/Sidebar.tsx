import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

const Sidebar = () => {
  const isMenuToggled = useSelector(
    (state: RootState) => state.header.isMenuToggled
  );
  const activeLink = "main-page__button main-page__button_active";
  const normalLink = "main-page__button";
  return (
    <div className={`main-page__left ${isMenuToggled ? "close" : "open"}`}>
      {/* кнопки категорій (ті самі) */}
      <ul className="main-page__left_list">
        <li className="main-page__left_item">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Користувачі
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/face"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Обличчя
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/bath-and-shower"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Ванна та душ
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/body"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Тіло
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/hair"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Волосся
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/for-him"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Для нього
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/gifts"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Подарунки
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/series"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Серії
          </NavLink>
        </li>
        <li className="main-page__left_item">
          <NavLink
            to="/accessories"
            className={({ isActive }) => (isActive ? activeLink : normalLink)}
          >
            Аксесуари
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
