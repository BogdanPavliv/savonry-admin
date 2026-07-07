import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../redux/store";
import { createUser } from "../redux/features/users/usersSlice";
import { useAuthForm } from "../hooks/useAuthForm";
import UserNameInput from "../components/Inputs/UserNameInput";
import EmailInput from "../components/Inputs/EmailInput";
import UserPasswordInput from "../components/Inputs/UserPasswordInput";
import { IInputs } from "../types/inputs";
import "../styles/create-page/create-page.scss";

const CreateUser = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { register, errors, handleSubmit } = useAuthForm();

  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "customer",
  });
  const [userAvatar, setUserAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // для модального вікна
  const [showModal, setShowModal] = useState(false);

  const handleUserChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUserAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUserAvatar(file);
      const url = URL.createObjectURL(file);
      setAvatarPreview(url);
    } else {
      setUserAvatar(null);
      setAvatarPreview(null);
    }
  };

  const handleUserSubmit = async (data: IInputs) => {
    const userData = new FormData();
    userData.append("username", data.username);
    userData.append("email", data.email);
    userData.append("password", data.password);
    userData.append("role", userForm.role);
    if (userAvatar) {
      userData.append("avatar", userAvatar);
    }
    await dispatch(createUser(userData));

    alert("Користувача створено успішно");
    setUserForm({ username: "", email: "", password: "", role: "customer" });
    if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    setUserAvatar(null);
    setAvatarPreview(null);
  };

  const confirmRemoveAvatar = () => {
    if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    setUserAvatar(null);
    setAvatarPreview(null);
    setShowModal(false);
  };

  return (
    <div className="main-page">
      <div className="create-page__wrapper">
        <div className="create-page">
          <form
            className="create-page__form"
            onSubmit={handleSubmit(handleUserSubmit)}
            encType="multipart/form-data"
          >
            <div className="form__blocks">
              <div className="form__block">
                <p className="form__block__text">Аватар:</p>
                <label
                  htmlFor="avatar-upload"
                  role="button"
                  className="form__block__button"
                >
                  <input
                    id="avatar-upload"
                    className="form__block__file"
                    type="file"
                    name="avatar"
                    onChange={handleUserAvatarChange}
                  />
                  <p className="form__block__drop_text">
                    Drop a picture to upload, or click to select it.
                  </p>
                </label>
                {avatarPreview && (
                  <div className="form__block__previews_wrapper">
                    <div className="form__block__previews_content">
                      <img
                        className="form__block__img"
                        src={avatarPreview}
                        alt="avatar preview"
                      />
                      <button
                        type="button"
                        className="form__block__btn"
                        onClick={() => setShowModal(true)}
                      >
                        <img
                          className="form__block__remove_img"
                          src="../remove.svg"
                          alt="Remove"
                        />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="form__block__container">
                <div className="form__block">
                  <select
                    className="form__block__select"
                    name="role"
                    value={userForm.role}
                    onChange={handleUserChange}
                  >
                    <option value="admin">admin</option>
                    <option value="manager">manager</option>
                    <option value="customer">customer</option>
                  </select>
                </div>
                <UserNameInput
                  register={register}
                  errors={errors}
                  username={userForm.username}
                  handleChange={(value: string) =>
                    setUserForm((prev) => ({ ...prev, username: value }))
                  }
                />
                <EmailInput
                  register={register}
                  errors={errors}
                  email={userForm.email}
                  handleChange={(value: string) =>
                    setUserForm((prev) => ({ ...prev, email: value }))
                  }
                />
                <UserPasswordInput
                  register={register}
                  errors={errors}
                  password={userForm.password}
                  handleChange={(value: string) =>
                    setUserForm((prev) => ({ ...prev, password: value }))
                  }
                />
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

      {/* Модальне вікно підтвердження видалення */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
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
            <p>Ви впевнені, що хочете видалити аватар?</p>
            <div style={{ marginTop: "15px" }}>
              <button
                onClick={confirmRemoveAvatar}
                style={{
                  marginRight: "10px",
                  background: "red",
                  color: "white",
                  padding: "5px 10px",
                  border: "none",
                  borderRadius: "4px",
                }}
              >
                Так, видалити
              </button>
              <button
                onClick={() => setShowModal(false)}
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
        </div>
      )}
    </div>
  );
};

export default CreateUser;
