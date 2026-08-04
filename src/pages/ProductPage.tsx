// Product.tsx
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { useAuthForm } from "../hooks/useAuthForm";
import { IInputs } from "../types/inputs";
import NameInput from "../components/Inputs/NameInput";
import PriceInput from "../components/Inputs/PriceInput";
import ArticleInput from "../components/Inputs/ArticleInput";
import VolumeInput from "../components/Inputs/VolumeInput";
import ReadMoreTextArea from "../components/Inputs/ReadMoreTextArea";
import CompositionTextArea from "../components/Inputs/CompositionTextArea";
import DescriptionTextArea from "../components/Inputs/DescriptionTextArea";

import {
  updateProduct,
  deleteProduct,
  fetchProductById,
  clearSelectedProduct,
} from "../redux/features/products/productsSlice";

interface ImageType {
  file?: File;
  preview?: string;
  original?: string; // шлях з бекенду
}

interface ProductType {
  name: string;
  images: ImageType[];
  price: number;
  category?: string;
  vendorCode?: string;
  volume?: string;
  subcategory?: string;
  inStock?: boolean;
  readMore?: string;
  popularity?: number;
  isNewProduct: boolean;
  promotion?: boolean;
  isBestseller?: boolean;
  composition?: string;
  description?: string;
  [key: string]: any;
}

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { register, errors, handleSubmit } = useAuthForm();

  // Стейт з Redux
  const { selectedProduct, loading } = useSelector(
    (state: RootState) => state.products
  );

  // Локальний стейт для редагування
  const [product, setProduct] = useState<ProductType | null>(null);

  // Для збереження createObjectURL
  const objectURLs = useRef<string[]>([]);

  // Для модалки видалення
  const [imageToDelete, setImageToDelete] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Завантаження товару
  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }

    return () => {
      dispatch(clearSelectedProduct());
      objectURLs.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [id, dispatch]);

  // Коли selectedProduct змінюється — оновлюємо локальний стейт
  useEffect(() => {
    if (selectedProduct) {
      setProduct({
        ...selectedProduct,
        images:
          selectedProduct.images?.map((imgPath: string) => ({
            original: imgPath,
          })) || [],
      });
    }
  }, [selectedProduct]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    if (!product) return;
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    const { name, value, type } = target;
    setProduct((prev) =>
      prev
        ? {
            ...prev,
            [name]:
              type === "checkbox"
                ? (target as HTMLInputElement).checked
                : value,
          }
        : null
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!product || !e.target.files) return;
    const newFiles = Array.from(e.target.files).map((file) => {
      const preview = URL.createObjectURL(file);
      objectURLs.current.push(preview);
      return { file, preview };
    });

    setProduct((prev) =>
      prev
        ? {
            ...prev,
            images: [...prev.images, ...newFiles],
          }
        : null
    );
  };

  const handleSave = (data: IInputs) => {
    if (!product || !id) return;
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("price", String(data.price));
    formData.append("category", product.category || "");
    formData.append("vendorCode", data.vendorCode);
    formData.append("volume", product.volume || "");
    formData.append("subcategory", product.subcategory || "");
    formData.append("readMore", data.readMore);
    formData.append("composition", data.composition);
    formData.append("description", data.description);
    formData.append("popularity", String(product.popularity ?? ""));
    formData.append("inStock", String(product.inStock));
    formData.append("isNewProduct", String(product.isNewProduct));
    formData.append("promotion", String(product.promotion));
    formData.append("isBestseller", String(product.isBestseller));

    product.images.forEach((img) => {
      if (img.file) {
        formData.append("images", img.file);
      } else if (img.original) {
        formData.append("existingImages", img.original);
      }
    });

    dispatch(updateProduct({ id, data: formData }));
  };

  const handleDelete = () => {
    if (!id) return;
    dispatch(deleteProduct(id));
    navigate("/");
  };

  const removeImage = () => {
    if (imageToDelete === null || !product) return;

    const img = product.images[imageToDelete];
    if (img.preview) {
      URL.revokeObjectURL(img.preview);
      objectURLs.current = objectURLs.current.filter((u) => u !== img.preview);
    }

    setProduct((prev) =>
      prev
        ? {
            ...prev,
            images: prev.images.filter((_, idx) => idx !== imageToDelete),
          }
        : null
    );

    setShowModal(false);
    setImageToDelete(null);
  };

  if (loading) return <div>Завантаження...</div>;
  if (!product) return <div>Товар не знайдено</div>;

  return (
    <div className="main-page">
      <div className="create-page__wrapper">
        <div className="create-page">
          <form
            className="create-page__form"
            onSubmit={handleSubmit(handleSave)}
            encType="multipart/form-data"
          >
            <div className="form__blocks">
              <div className="form__blocks__inputs">
                <NameInput
                  register={register}
                  errors={errors}
                  name={product.name}
                  handleChange={(value: string) =>
                    setProduct((prev) =>
                      prev ? { ...prev, name: value } : null
                    )
                  }
                />
                <PriceInput
                  register={register}
                  errors={errors}
                  price={product.price}
                  handleChange={(value: string) =>
                    setProduct((prev) =>
                      prev ? { ...prev, price: Number(value) } : null
                    )
                  }
                />
                <div className="form__block form__block__input_margin">
                  <select
                    className="form__block__select"
                    name="category"
                    onChange={handleChange}
                    value={product.category}
                  >
                    <option value="" disabled>
                      Оберіть категорію
                    </option>
                    <option value="обличчя">обличчя</option>
                    <option value="ванна та душ">ванна та душ</option>
                    <option value="тіло">тіло</option>
                    <option value="волосся">волосся</option>
                    <option value="для нього">для нього</option>
                    <option value="подарунки">подарунки</option>
                    <option value="серії">серії</option>
                    <option value="аксесуари">аксесуари</option>
                  </select>
                </div>
                <ArticleInput
                  register={register}
                  errors={errors}
                  vendorCode={product.vendorCode}
                  handleChange={(value: string) =>
                    setProduct((prev) =>
                      prev ? { ...prev, vendorCode: value } : null
                    )
                  }
                />
                <VolumeInput
                  register={register}
                  errors={errors}
                  volume={product.volume}
                  handleChange={(value: string) =>
                    setProduct((prev) =>
                      prev ? { ...prev, volume: value } : null
                    )
                  }
                />
                <div className="form__block form__block__input_margin">
                  <select
                    className="form__block__select"
                    name="subcategory"
                    onChange={handleChange}
                    value={product.subcategory || ""}
                  >
                    <option value="" disabled>
                      Оберіть підкатегорію
                    </option>
                    <option value="" disabled>
                      Обличчя
                    </option>
                    <option value="креми">креми</option>
                    <option value="скраби">скраби</option>
                    <option value="сироватки">сироватки</option>
                    <option value="маски">маски</option>
                    <option value="" disabled>
                      Ванна та душ
                    </option>
                    <option value="бомбочки для ванни">
                      бомбочки для ванни
                    </option>
                    <option value="солі">солі</option>
                    <option value="мило ручної роботи">
                      мило ручної роботи
                    </option>
                    <option value="вируючі кульки для ванн">
                      вируючі кульки для ванн
                    </option>
                    <option value="" disabled>
                      Тіло
                    </option>
                    <option value="антибактеріальні засоби">
                      антибактеріальні засоби
                    </option>
                    <option value="антицелюлітна серія">
                      антицелюлітна серія
                    </option>
                    <option value="антицелюлітна скраб-маска">
                      антицелюлітна скраб-маска
                    </option>
                    <option value="гель алое вера">гель алое вера</option>
                    <option value="дезодоранти">дезодоранти</option>
                    <option value="креми для тіла">креми для тіла</option>
                    <option value="масажні плитки">масажні плитки</option>
                    <option value="натуральні масла">натуральні масла</option>
                    <option value="обгортання">обгортання</option>
                    <option value="парфумовані спреї для тіла">
                      парфумовані спреї для тіла
                    </option>
                    <option value="скраби для тіла">скраби для тіла</option>
                    <option value="сонцезахисні засоби">
                      сонцезахисні засоби
                    </option>
                    <option value="засоби для ніг">засоби для ніг</option>
                    <option value="засоби для рук">засоби для рук</option>
                    <option value="щітки для сухого масажу">
                      щітки для сухого масажу
                    </option>
                    <option value="" disabled>
                      Волосся
                    </option>
                    <option value="шампуні">шампуні</option>
                    <option value="бальзами">бальзами</option>
                    <option value="маски">маски</option>
                  </select>
                </div>
                <ReadMoreTextArea
                  register={register}
                  errors={errors}
                  readMore={product.readMore}
                  handleChange={(value: string) =>
                    setProduct((prev) =>
                      prev ? { ...prev, readMore: value } : null
                    )
                  }
                />
                <CompositionTextArea
                  register={register}
                  errors={errors}
                  composition={product.composition}
                  handleChange={(value: string) =>
                    setProduct((prev) =>
                      prev ? { ...prev, composition: value } : null
                    )
                  }
                />
              </div>
              <div className="form__blocks__checkboxes">
                <DescriptionTextArea
                  register={register}
                  errors={errors}
                  description={product.description}
                  handleChange={(value: string) =>
                    setProduct((prev) =>
                      prev ? { ...prev, description: value } : null
                    )
                  }
                />
                <select
                  className="form__block__select form__block__input_margin"
                  name="popularity"
                  onChange={handleChange}
                  value={product.popularity}
                >
                  <option value="" disabled>
                    Оберіть популярність
                  </option>
                  <option value="300">300</option>
                  <option value="500">500</option>
                  <option value="700">700</option>
                  <option value="800">800</option>
                  <option value="1000">1000</option>
                  <option value="1200">1200</option>
                </select>
                <fieldset className="form__block__fieldset form__block__input_margin">
                  <legend className="form__block__legend">В наявності</legend>
                  <div className="form__block__checkbox_wrapper">
                    <input
                      className="form__block__checkbox"
                      type="checkbox"
                      name="inStock"
                      id="inStock"
                      onChange={handleChange}
                      checked={product.inStock}
                    />
                    <label
                      className="form__block__label"
                      htmlFor="inStock"
                    ></label>
                    inStock
                  </div>
                </fieldset>
                <fieldset className="form__block__fieldset form__block__input_margin">
                  <legend className="form__block__legend">Новинка</legend>
                  <div className="form__block__checkbox_wrapper">
                    <input
                      className="form__block__checkbox"
                      type="checkbox"
                      name="isNewProduct"
                      id="isNewProduct"
                      onChange={handleChange}
                      checked={product.isNewProduct}
                    />
                    <label
                      className="form__block__label"
                      htmlFor="isNewProduct"
                    ></label>
                    isNewProduct
                  </div>
                </fieldset>
                <fieldset className="form__block__fieldset form__block__input_margin">
                  <legend className="form__block__legend">Акція</legend>
                  <div className="form__block__checkbox_wrapper">
                    <input
                      className="form__block__checkbox"
                      type="checkbox"
                      name="promotion"
                      id="promotion"
                      onChange={handleChange}
                      checked={product.promotion}
                    />
                    <label
                      className="form__block__label"
                      htmlFor="promotion"
                    ></label>
                    Promotion
                  </div>
                </fieldset>
                <fieldset className="form__block__fieldset form__block__input_margin">
                  <legend className="form__block__legend">Бестселер</legend>
                  <div className="form__block__checkbox_wrapper">
                    <input
                      className="form__block__checkbox"
                      type="checkbox"
                      name="isBestseller"
                      id="isBestseller"
                      onChange={handleChange}
                      checked={product.isBestseller}
                    />
                    <label
                      className="form__block__label"
                      htmlFor="isBestseller"
                    ></label>
                    isBestseller
                  </div>
                </fieldset>
              </div>
              <div className="form__block">
                <p className="form__block__text">Зображення товару *</p>
                <label
                  htmlFor="avatar-upload"
                  role="button"
                  className="form__block__button"
                >
                  <input
                    id="avatar-upload"
                    className="form__block__file"
                    type="file"
                    name="images"
                    multiple
                    onChange={handleFileChange}
                  />
                  <p className="form__block__drop_text">
                    Drop some pictures to upload, or click to select one.
                  </p>
                </label>

                <div className="form__block__previews_wrapper">
                  {product.images.map((img, idx) => {
                    const imgSrc = img.preview
                      ? img.preview
                      : img.original
                      ? `https://savonry-server-app-gki2.onrender.com${img.original}`
                      : null;
                    if (!imgSrc) return null;
                    return (
                      <div key={idx} className="form__block__previews_content">
                        <img
                          className="form__block__img"
                          src={imgSrc}
                          alt={`preview-${idx}`}
                        />
                        <button
                          type="button"
                          className="form__block__btn"
                          onClick={() => {
                            setImageToDelete(idx);
                            setShowModal(true);
                          }}
                        >
                          <img
                            className="form__block__remove_img"
                            src="../remove.svg"
                            alt="Remove"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="create-page__btn_wrapper">
              <div className="create-page__content">
                <button className="create-page__btn" type="submit">
                  <img
                    className="create-page__img"
                    src="../save.svg"
                    alt="Save"
                  />
                  Save
                </button>
                <button
                  className="create-page__delete_btn"
                  onClick={handleDelete}
                >
                  <img
                    className="create-page__img"
                    src="../remove-small.svg"
                    alt="Save"
                  />
                  Delete
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      {/* Модальне вікно підтвердження видалення */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p className="modal-title">
              Ви впевнені, що хочете видалити це фото?
            </p>
            <div className="modal-btns">
              <button onClick={removeImage} className="modal-yes-btn">
                Так, видалити
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setImageToDelete(null);
                }}
                className="modal-cancel-btn"
              >
                Скасувати
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;
