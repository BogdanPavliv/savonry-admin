import { Routes, Route, useLocation } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import SidebarModal from "../components/SidebarModal";
import UsersPage from "../pages/UsersPage";
import FacePage from "../pages/FacePage";
import BathAndShowerPage from "../pages/BathAndShowerPage";
import BodyPage from "../pages/BodyPage";
import HairPage from "../pages/HairPage";
import ForHimPage from "../pages/ForHimPage";
import GiftsPage from "../pages/GiftsPage";
import SeriesPage from "../pages/SeriesPage";
import AccessoriesPage from "../pages/AccessoriesPage";
import ProductPage from "../pages/ProductPage";
import { useMediaQuery } from "../hooks/useMediaQuery";
// import CreatePage from "../pages/CreatePage";
import CreateProduct from "../pages/CreateProduct";
import CreateUser from "../pages/CreateUser";
import LoginPage from "../pages/LoginPage";
import UserPage from "../pages/UserPage";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState, AppDispatch } from "../redux/store";
import { closeMenu } from "../redux/features/header/headerSlice";

export default function AppWrapper() {
  const dispatch = useDispatch<AppDispatch>();
  const isMenuToggled = useSelector(
    (state: RootState) => state.header.isMenuToggled
  );
  console.log("isMenuToggled", isMenuToggled);
  
  const isMedia599 = useMediaQuery(599);

  const location = useLocation();

  // Якщо сторінка логіну — рендеримо тільки LoginPage
  if (location.pathname === "/login") {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    );
  }

  interface CloseModalEvent extends React.MouseEvent<HTMLDivElement> {}

  const closeModal = (e: CloseModalEvent) => {
    // e.stopPropagation();
    if (!(e.target as HTMLElement).classList.contains("main-page__modal_left")) {
      dispatch(closeMenu())
      console.log("close modal");
    }
  };

  // Усі інші сторінки відображаються в wrapper + Sidebar
  return (
    <div className="wrapper">
      <Header />
      <div className="content">
        {!isMedia599 && <Sidebar />}
        {isMedia599 && isMenuToggled && (
          <div className="modal-sidebar-overlay" onClick={closeModal}>
            <SidebarModal />
          </div>
        )}
        <Routes>
          <Route path="/" element={<UsersPage />} />
          <Route path="/face" element={<FacePage />} />
          <Route path="/bath-and-shower" element={<BathAndShowerPage />} />
          <Route path="/body" element={<BodyPage />} />
          <Route path="/hair" element={<HairPage />} />
          <Route path="/for-him" element={<ForHimPage />} />
          <Route path="/gifts" element={<GiftsPage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/accessories" element={<AccessoriesPage />} />
          <Route
            path="/product/:id"
            element={
              <ProtectedRoute>
                <ProductPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-user"
            element={
              <ProtectedRoute>
                <CreateUser />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-product"
            element={
              <ProtectedRoute>
                <CreateProduct />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/:id"
            element={
              <ProtectedRoute>
                <UserPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}
