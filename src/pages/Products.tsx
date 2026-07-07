// src/pages/Products.tsx
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { fetchProducts } from "../redux/features/products/productsSlice";
import { fetchUsers } from "../redux/features/users/usersSlice";
import { useNavigate } from "react-router-dom";
import "../styles/products/products.scss"; // Assuming you have a CSS file for styles

import type { User } from "../redux/features/users/usersSlice";
const Products = () => {
  const [categories, setCategories] = useState<string>("обличчя");
  const dispatch = useDispatch<AppDispatch>();
  const { products } = useSelector((state: RootState) => state.products);
  const { users, loading: usersLoading } = useSelector(
    (state: RootState) => state.users
  );
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchUsers());
  }, [dispatch]);

  const filteredProducts = products.filter(
    (product) => product.category === categories
  );

  return (
    <div className="products-page">
      <div className="products-page__wrapper">
        <div className="products-page__inner">
          <div className="products-page__top">
            <NavLink to="/create" className="products-page__button">
              + create
            </NavLink>
          </div>

          {/* --- MIDDLE: список користувачів --- */}
          <div className="products-page__middle">
            <div className="products-page__left">
              <ul className="products-page__left_list">
                <li className="products-page__left_item">
                  <button className="products-page__button">Користувачі</button>
                </li>
              </ul>
            </div>
            <div className="products-page__right">
              <div className="products-page__table_wrapper">
                <table className="products-page__table">
                  <thead className="products-page__thead">
                    <tr className="products-page__tr">
                      <th className="products-page__th">
                        <span>Id</span>
                      </th>
                      <th className="products-page__th">
                        <span>Ім'я</span>
                      </th>
                      <th className="products-page__th">
                        <span>Email</span>
                      </th>
                    </tr>
                  </thead>
                  {usersLoading ? (
                    <tbody className="products-page__tbody">
                      <tr
                        className="products-page__tr"
                        style={{ cursor: "pointer" }}
                      >
                        <td className="products-page__td">
                          <span>Завантаження користувачів...</span>
                        </td>
                      </tr>
                    </tbody>
                  ) : (
                    <tbody className="products-page__tbody">
                      {users.map((user: User) => (
                        <tr
                          key={user._id}
                          onClick={() => navigate(`/user/${user._id}`)}
                          className="products-page__tr"
                          style={{ cursor: "pointer" }}
                        >
                          <td className="products-page__td">
                            <span>{user._id}</span>
                          </td>
                          <td className="products-page__td">
                            <span>{user.username}</span>
                          </td>
                          <td className="products-page__td">
                            <span>{user.email}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  )}
                </table>
              </div>
            </div>
          </div>
          {/* --- /MIDDLE --- */}

          <h1 className="products-page__title">Products</h1>

          <div className="products-page__bottom">
            <div className="products-page__left">
              {/* кнопки категорій (ті самі) */}
              <ul className="products-page__left_list">
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("обличчя")}
                  >
                    Лице
                  </button>
                </li>
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("ванна та душ")}
                  >
                    Ванна та душ
                  </button>
                </li>
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("тіло")}
                  >
                    Тіло
                  </button>
                </li>
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("волосся")}
                  >
                    Волосся
                  </button>
                </li>
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("для нього")}
                  >
                    Для нього
                  </button>
                </li>
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("подарунки")}
                  >
                    Подарунки
                  </button>
                </li>
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("серії")}
                  >
                    Серії
                  </button>
                </li>
                <li className="products-page__left_item">
                  <button
                    className="products-page__button"
                    onClick={() => setCategories("аксесуари")}
                  >
                    Аксесуари
                  </button>
                </li>
              </ul>
            </div>

            <div className="products-page__right">
              <div className="products-page__table_wrapper">
                <table className="products-page__table">
                  <thead className="products-page__thead">
                    <tr className="products-page__tr">
                      <th className="products-page__th">
                        <span>Id</span>
                      </th>
                      <th className="products-page__th">
                        <span>Категорія</span>
                      </th>
                      <th className="products-page__th">
                        <span>Підкатегорія</span>
                      </th>
                      <th className="products-page__th">
                        <span>Ціна</span>
                      </th>
                      <th className="products-page__th">
                        <span>Назва</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="products-page__tbody">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product._id}
                        className="products-page__tr"
                        onClick={() => navigate(`/product/${product._id}`)}
                        style={{ cursor: "pointer" }}
                      >
                        <td className="products-page__td">
                          <span>{product._id}</span>
                        </td>
                        <td className="products-page__td">
                          <span>{product.category}</span>
                        </td>
                        <td className="products-page__td">
                          <span>{product.subcategory}</span>
                        </td>
                        <td className="products-page__td">
                          <span>{product.price}</span>
                        </td>
                        <td className="products-page__td">
                          <span>{product.name}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
