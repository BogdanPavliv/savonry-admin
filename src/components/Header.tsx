import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { useNavigate } from "react-router-dom";
import { logout } from "../redux/features/auth/authSlice";
import { toggleMenu } from "../redux/features/header/headerSlice";
import "../styles/header/header.scss";

const Header = () => {
  const [logoutWrapper, SetLogoutWrapper] = useState(false);
  const isMenuToggled = useSelector(
    (state: RootState) => state.header.isMenuToggled
  );
  const { user } = useSelector((state: RootState) => state.auth);

  const dispatch = useDispatch<AppDispatch>();

  const navigate = useNavigate();

  const logoutWrapperHandler = () => {
    SetLogoutWrapper((logoutWrapper) => !logoutWrapper)
  }

  const logoutHandler = () => {
    console.log("Logout");

    dispatch(logout());
    window.localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header__toolbar">
        <button className={`menu__btn ${isMenuToggled ? "open" : "close"}`} onClick={() => dispatch(toggleMenu())}>
          <img src="/menu-btn.svg" alt="" />
        </button>
        <h6 className="header__title"></h6>
        <div className="header__avatar_wrapper">
          <button className="header__avatar_btn" onClick={logoutWrapperHandler}>
            <img
              className="header__avatar_img"
              src={
                user?.avatar
                  ? `https://savonry-server-app-gki2.onrender.com/${user.avatar}`
                  : "./profile.svg"
              }
              alt="profile"
            />
            {user?.username}
            {logoutWrapper && (
              <div className="header__logout_wrapper">
                <ul className="header__logout_list">
                  <li className="header__logout_item" onClick={logoutHandler}>
                    <img className="header__logout_img" src="./logout.svg" alt="logout" />
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
