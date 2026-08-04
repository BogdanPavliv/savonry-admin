// src/pages/UserPage.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import {
  fetchUserById,
  updateUser,
  deleteUser,
} from "../redux/features/users/usersSlice";
import { deleteUserAvatar } from "../redux/features/users/usersSlice";
import { useAuthForm } from "../hooks/useAuthForm";
import UserNameInput from "../components/Inputs/UserNameInput";
import EmailInput from "../components/Inputs/EmailInput";
import { IInputs } from "../types/inputs";
import "../styles/create-page/create-page.scss";

type Role = "admin" | "manager" | "customer";

interface UserForm {
  username: string;
  email: string;
  role: Role;
  avatar?: string;
}

const UserPage = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { register, errors, handleSubmit } = useAuthForm();

  const { selectedUser, loading, error } = useSelector(
    (state: RootState) => state.users
  );

  const [form, setForm] = useState<UserForm>({
    username: "",
    email: "",
    role: "customer",
    avatar: "",
  });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // Стейт для модалки видалення аватара
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (selectedUser) {
      setForm({
        username: selectedUser.username ?? "",
        email: selectedUser.email ?? "",
        role: (selectedUser.role as Role) ?? "customer",
        avatar: selectedUser.avatar ?? "",
      });
    }
  }, [selectedUser]);

  useEffect(() => {
    if (id) {
      dispatch(fetchUserById(id));
    }
  }, [dispatch, id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setForm((prev) => ({
        ...prev,
        avatar: URL.createObjectURL(file), // Для превʼю
      }));
    }
  };

  const handleSave = async (data: IInputs) => {
    if (!id) return;

    const formData = new FormData();
    formData.append("username", data.username);
    formData.append("email", data.email);
    formData.append("role", form.role);
    if (avatarFile) {
      formData.append("avatar", avatarFile);
    }

    const result = await dispatch(updateUser({ id, data: formData }));
    if (updateUser.fulfilled.match(result)) {
      alert("Дані збережено");
    } else {
      alert("Помилка при збереженні");
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    if (!window.confirm("Видалити користувача?")) return;
    const result = await dispatch(deleteUser(id));
    if (deleteUser.fulfilled.match(result)) {
      navigate("/");
    }
  };

  // Видалення аватара (локально)
  const removeAvatar = async () => {
    if (!id) return;

    const result = await dispatch(deleteUserAvatar(id));
    if (deleteUserAvatar.fulfilled.match(result)) {
      alert("Аватар видалено");
      setShowModal(false);
    } else {
      alert("Помилка при видаленні аватара");
    }
  };

  if (loading) return <div>Завантаження...</div>;
  if (error) return <div style={{ color: "red" }}>Помилка: {error}</div>;
  if (!selectedUser) return <div>Користувача не знайдено.</div>;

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
                    accept="image/*"
                    onChange={handleAvatarChange}
                  />
                  <p className="form__block__drop_text">
                    Drop a picture to upload, or click to select it.
                  </p>
                </label>
                {form.avatar && (
                  <div className="form__block__previews_wrapper">
                    <div className="form__block__previews_content">
                      <img
                        className="form__block__img"
                        src={
                          form.avatar.startsWith("blob:")
                            ? form.avatar
                            : `https://savonry-server-app-gki2.onrender.com/${form.avatar}`
                        }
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
                    value={form.role}
                    onChange={handleChange}
                  >
                    <option value="admin">admin</option>
                    <option value="manager">manager</option>
                    <option value="customer">customer</option>
                  </select>
                </div>
                <UserNameInput
                  register={register}
                  errors={errors}
                  username={form.username}
                  handleChange={(value: string) =>
                    setForm((prev) => ({ ...prev, username: value }))
                  }
                />
                <EmailInput
                  register={register}
                  errors={errors}
                  email={form.email}
                  handleChange={(value: string) =>
                    setForm((prev) => ({ ...prev, email: value }))
                  }
                />
              </div>
            </div>
            <div className="create-page__btn_wrapper">
              <div className="create-page__content">
                <button 
                  className="create-page__btn" 
                  type="submit"
                >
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
              Ви впевнені, що хочете видалити аватар?
            </p>
            <div className="modal-btns">
              <button onClick={removeAvatar} className="modal-yes-btn">
                Так, видалити
              </button>
              <button
                onClick={() => setShowModal(false)}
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

export default UserPage;
