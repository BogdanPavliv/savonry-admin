import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../redux/store";
import { createProduct } from "../redux/features/products/productsSlice";
import { useAuthForm } from "../hooks/useAuthForm";
import { IInputs } from "../types/inputs";
import NameInput from "../components/Inputs/NameInput";
import PriceInput from "../components/Inputs/PriceInput";
import ArticleInput from "../components/Inputs/ArticleInput";
import VolumeInput from "../components/Inputs/VolumeInput";
import ReadMoreTextArea from "../components/Inputs/ReadMoreTextArea";
import CompositionTextArea from "../components/Inputs/CompositionTextArea";
import DescriptionTextArea from "../components/Inputs/DescriptionTextArea";
import "../styles/create-page/create-page.scss";

const CreateProduct = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { register, errors, handleSubmit } = useAuthForm();

  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    category: "",
    vendorCode: "",
    volume: "",
    subcategory: "",
    inStock: false,
    readMore: "",
    popularity: 0,
    isNewProduct: false,
    promotion: false,
    isBestseller: false,
    composition: "",
    description: "",
    images: [],
  });

  const [imageFiles, setImageFiles] = useState<File[]>([]); // зробимо масив File
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [imageToRemoveIndex, setImageToRemoveIndex] = useState<number | null>(
    null
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    const { name, value, type } = target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (target as HTMLInputElement).checked : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles = Array.from(files);
      const previews = newFiles.map((file) => URL.createObjectURL(file));
      setImageFiles((prev) => [...prev, ...newFiles]);
      setImagePreviews((prev) => [...prev, ...previews]);
    }
  };

  const handleRemoveClick = (index: number) => {
    setImageToRemoveIndex(index);
    setShowConfirmModal(true);
  };

  const confirmRemoveImage = () => {
    if (imageToRemoveIndex !== null) {
      setImageFiles((prev) =>
        prev.filter((_, idx) => idx !== imageToRemoveIndex)
      );
      setImagePreviews((prev) =>
        prev.filter((_, idx) => idx !== imageToRemoveIndex)
      );
      setImageToRemoveIndex(null);
      setShowConfirmModal(false);
    }
  };

  const cancelRemoveImage = () => {
    setImageToRemoveIndex(null);
    setShowConfirmModal(false);
  };

  const onFormSubmit = async (data: IInputs) => {
    const cpData = new FormData();
    cpData.append("name", data.name);
    cpData.append("price", String(data.price));
    cpData.append("category", formData.category || "");
    cpData.append("vendorCode", data.vendorCode);
    cpData.append("volume", data.volume);
    cpData.append("subcategory", formData.subcategory || "");
    cpData.append("readMore", data.readMore);
    cpData.append("composition", data.composition);
    cpData.append("description", data.description);
    cpData.append("popularity", String(formData.popularity ?? ""));
    cpData.append("inStock", String(formData.inStock));
    cpData.append("isNewProduct", String(formData.isNewProduct));
    cpData.append("promotion", String(formData.promotion));
    cpData.append("isBestseller", String(formData.isBestseller));

    if (imageFiles.length > 0) {
      for (let i = 0; i < imageFiles.length; i++) {
        cpData.append("images", imageFiles[i]);
      }
    }

    await dispatch(createProduct(cpData));
    alert("Товар додано успішно");
    setImageFiles([]);
    setImagePreviews([]);
  };

  return (
    <div className="main-page">
      <div className="create-page__wrapper">
        <div className="create-page">
          <form
            className="create-page__form"
            onSubmit={handleSubmit(onFormSubmit)}
            encType="multipart/form-data"
          >
            <div className="form__blocks">
              <div className="form__blocks__inputs">
                <NameInput
                  register={register}
                  errors={errors}
                  name={formData.name}
                  handleChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, name: value }))
                  }
                />
                <PriceInput
                  register={register}
                  errors={errors}
                  price={Number(formData.price)}
                  handleChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, price: Number(value) }))
                  }
                />
                <div className="form__block form__block__input_margin">
                  <select
                    className="form__block__select"
                    name="category"
                    onChange={handleChange}
                    value={formData.category}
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
                  vendorCode={formData.vendorCode}
                  handleChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, vendorCode: value }))
                  }
                />
                <VolumeInput
                  register={register}
                  errors={errors}
                  volume={formData.volume}
                  handleChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, volume: value }))
                  }
                />
                <div className="form__block form__block__input_margin">
                  <select
                    className="form__block__select"
                    name="subcategory"
                    onChange={handleChange}
                    value={formData.subcategory}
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
                  readMore={formData.readMore}
                  handleChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, readMore: value }))
                  }
                />
                <CompositionTextArea
                  register={register}
                  errors={errors}
                  composition={formData.composition}
                  handleChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, composition: value }))
                  }
                />
              </div>
              <div className="form__blocks__checkboxes">
                <DescriptionTextArea
                  register={register}
                  errors={errors}
                  description={formData.description}
                  handleChange={(value: string) =>
                    setFormData((prev) => ({ ...prev, description: value }))
                  }
                />
                <select
                  className="form__block__select form__block__input_margin"
                  name="popularity"
                  onChange={handleChange}
                  defaultValue=""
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
                      checked={formData.inStock}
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
                      checked={formData.isNewProduct}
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
                      checked={formData.promotion}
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
                      checked={formData.isBestseller}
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

                {imagePreviews.length > 0 && (
                  <div className="form__block__previews_wrapper">
                    {imagePreviews.map((src, idx) => (
                      <div key={idx} className="form__block__previews_content">
                        <img
                          className="form__block__img"
                          src={src}
                          alt={`preview-${idx}`}
                        />
                        <button
                          type="button"
                          className="form__block__btn"
                          onClick={() => handleRemoveClick(idx)}
                        >
                          <img
                            className="form__block__remove_img"
                            src="../remove.svg"
                            alt="Remove"
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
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
              </div>
            </div>
          </form>
        </div>
      </div>

      {showConfirmModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              minWidth: "300px",
              textAlign: "center",
            }}
          >
            <p>Видалити це зображення?</p>
            <button
              onClick={confirmRemoveImage}
              style={{
                marginRight: "10px",
                background: "red",
                color: "white",
                padding: "5px 10px",
                border: "none",
                borderRadius: "4px",
              }}
            >
              Так
            </button>
            <button
              onClick={cancelRemoveImage}
              style={{
                background: "gray",
                color: "white",
                padding: "5px 10px",
                border: "none",
                borderRadius: "4px",
              }}
            >
              Скасувати
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateProduct;
