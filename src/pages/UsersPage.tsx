import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { fetchUsers } from "../redux/features/users/usersSlice";
import ReactPaginate from "react-paginate";
import "../styles/products/products.scss"; // Assuming you have a CSS file for styles

import type { User } from "../redux/features/users/usersSlice";
const UsersPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { users, loading: usersLoading } = useSelector(
    (state: RootState) => state.users
  );
  const navigate = useNavigate();

  // Ініціалізація зі збережених значень
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = localStorage.getItem("face_currentPage");
    return savedPage ? Number(savedPage) : 0;
  });

  const [itemsPerPage, setItemsPerPage] = useState(() => {
    const savedRows = localStorage.getItem("face_itemsPerPage");
    return savedRows ? Number(savedRows) : 10;
  });

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Обчислення індексів
  const offset = currentPage * itemsPerPage;
  const currentItems = users.slice(offset, offset + itemsPerPage);
  const pageCount = Math.ceil(users.length / itemsPerPage);

  const handlePageClick = (event: { selected: number }) => {
    setCurrentPage(event.selected);
    localStorage.setItem("face_currentPage", String(event.selected));
  };

  const handleRowsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newItemsPerPage = Number(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(0); // повертаємось на першу сторінку

    // збереження в localStorage
    localStorage.setItem("face_itemsPerPage", String(newItemsPerPage));
    localStorage.setItem("face_currentPage", "0");
  };

  // Формування рядка "1–10 of 50"
  const start = offset + 1;
  const end = Math.min(offset + itemsPerPage, users.length);
  const total = users.length;

  return (
    <div className="main-page">
      <div className="main-page__inner">
        <div className="main-page__top">
          <NavLink to="/create-user" className="main-page__create-button">
            <img className="main-page__img" src="../plus.svg" alt="Create" />
            create
          </NavLink>
        </div>

        {/* --- MIDDLE: список користувачів --- */}
        <div className="main-page__middle">
          <div className="main-page__right">
            <div className="main-page__table_wrapper">
              <table className="main-page__table">
                <thead className="main-page__thead">
                  <tr className="main-page__tr">
                    <th className="main-page__th">
                      <span>Id</span>
                    </th>
                    <th className="main-page__th">
                      <span>Ім'я</span>
                    </th>
                    <th className="main-page__th">
                      <span>Email</span>
                    </th>
                  </tr>
                </thead>
                {usersLoading ? (
                  <tbody className="main-page__tbody">
                    <tr className="main-page__tr" style={{ cursor: "pointer" }}>
                      <td className="main-page__td">
                        <span>Завантаження користувачів...</span>
                      </td>
                    </tr>
                  </tbody>
                ) : (
                  <tbody className="main-page__tbody">
                    {currentItems.map((user: User) => (
                      <tr
                        key={user._id}
                        onClick={() => navigate(`/user/${user._id}`)}
                        className="main-page__tr"
                        style={{ cursor: "pointer" }}
                      >
                        <td className="main-page__td">
                          <span>{user._id}</span>
                        </td>
                        <td className="main-page__td">
                          <span>{user.username}</span>
                        </td>
                        <td className="main-page__td">
                          <span>{user.email}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                )}
              </table>
            </div>

            {/* Пагінація + селект + інформація */}
            <div className="pagination__wrapper">
              <div className="pagination__spacer"></div>
              <div className="rows-per-page">
                <span>Rows per page:</span>
                <div className="pagination__select_wrapper">
                  <select value={itemsPerPage} onChange={handleRowsChange}>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                  </select>
                </div>
              </div>

              <div className="rows-info">{`${start}–${end} of ${total}`}</div>
              <div className="pagination__list__wrapper">
                <ReactPaginate
                  previousLabel={"<"}
                  nextLabel={">"}
                  breakLabel={"..."}
                  pageCount={pageCount}
                  marginPagesDisplayed={2}
                  pageRangeDisplayed={3}
                  onPageChange={handlePageClick}
                  containerClassName={"pagination"}
                  activeClassName={"active"}
                  pageClassName={"page-item"}
                  pageLinkClassName={"page-link"}
                  previousClassName={"page-item"}
                  nextClassName={"page-item"}
                  previousLinkClassName={"page-link"}
                  nextLinkClassName={"page-link"}
                  breakClassName={"page-item"}
                  breakLinkClassName={"page-link"}
                  forcePage={currentPage}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;
