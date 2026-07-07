import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { fetchProducts } from "../redux/features/products/productsSlice";
import ReactPaginate from "react-paginate";
import "../styles/products/products.scss";

const BathAndShowerPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { products } = useSelector((state: RootState) => state.products);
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
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products.filter(
    (product) => product.category === "ванна та душ"
  );

  // Обчислення індексів
  const offset = currentPage * itemsPerPage;
  const currentItems = filteredProducts.slice(offset, offset + itemsPerPage);
  const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);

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
  const end = Math.min(offset + itemsPerPage, filteredProducts.length);
  const total = filteredProducts.length;

  return (
    <div className="main-page">
      <div className="main-page__inner">
        <div className="main-page__top">
          <NavLink to="/create-product" className="main-page__create-button">
            <img className="main-page__img" src="../plus.svg" alt="Create" />
            create
          </NavLink>
        </div>

        <div className="main-page__bottom">
          <div className="main-page__right">
            <div className="main-page__table_wrapper">
              <table className="main-page__table">
                <thead className="main-page__thead">
                  <tr className="main-page__tr">
                    <th className="main-page__th">
                      <span>Id</span>
                    </th>
                    <th className="main-page__th">
                      <span>Категорія</span>
                    </th>
                    <th className="main-page__th">
                      <span>Підкатегорія</span>
                    </th>
                    <th className="main-page__th">
                      <span>Ціна</span>
                    </th>
                    <th className="main-page__th">
                      <span>Назва</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="main-page__tbody">
                  {currentItems.map((product) => (
                    <tr
                      key={product._id}
                      className="main-page__tr"
                      onClick={() => navigate(`/product/${product._id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td className="main-page__td">
                        <span>{product._id}</span>
                      </td>
                      <td className="main-page__td">
                        <span>{product.category}</span>
                      </td>
                      <td className="main-page__td">
                        <span>{product.subcategory}</span>
                      </td>
                      <td className="main-page__td">
                        <span>{product.price}</span>
                      </td>
                      <td className="main-page__td">
                        <span>{product.name}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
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

export default BathAndShowerPage;
