import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../redux/store";
import { createProduct } from "../redux/features/products/productsSlice";
import { createUser } from "../redux/features/users/usersSlice";

const CreatePage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    vendorCode: "",
    subcategory: "",
    inStock: true,
    readMore: "",
    popularity: 0,
    sizes: "",
    isNewProduct: false,
    promotion: false,
    isBestseller: false,
    composition: "",
    images: [],
  });

  const [imageFiles, setImageFiles] = useState<FileList | null>(null);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  // ✅ для користувача
  const [userForm, setUserForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "customer",
  });
  const [userAvatar, setUserAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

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
    setImageFiles(files);

    if (files) {
      const previews = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setImagePreviews(previews);
    } else {
      setImagePreviews([]);
    }
  };

  const handleUserChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setUserForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUserAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setUserAvatar(file);
      setAvatarPreview(URL.createObjectURL(file));
    } else {
      setUserAvatar(null);
      setAvatarPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("name", formData.name);
    data.append("price", formData.price.toString());
    data.append("category", formData.category);
    data.append("vendorCode", formData.vendorCode);
    data.append("subcategory", formData.subcategory);
    data.append("inStock", String(formData.inStock));
    data.append("readMore", formData.readMore);
    data.append("composition", formData.composition);
    data.append("popularity", formData.popularity.toString());
    data.append("sizes", formData.sizes);
    data.append("isNewProduct", String(formData.isNewProduct));
    data.append("promotion", String(formData.promotion));
    data.append("isBestseller", String(formData.isBestseller));

    if (imageFiles) {
      for (let i = 0; i < imageFiles.length; i++) {
        data.append("images", imageFiles[i]);
      }
    }
    await dispatch(createProduct(data));

    alert("Товар додано успішно");
    setImageFiles(null);
    setImagePreviews([]);
  };

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append("username", userForm.username);
    data.append("email", userForm.email);
    data.append("password", userForm.password);
    data.append("role", userForm.role);

    if (userAvatar) {
      data.append("avatar", userAvatar);
    }
    await dispatch(createUser(data));

    alert("Користувача створено успішно");
    setUserForm({ username: "", email: "", password: "", role: "customer" });
    setUserAvatar(null);
    setAvatarPreview(null);
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Додати Користувача</h2>
      <form onSubmit={handleUserSubmit} encType="multipart/form-data">
        <input
          name="username"
          placeholder="Ім'я користувача"
          value={userForm.username}
          onChange={handleUserChange}
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={userForm.email}
          onChange={handleUserChange}
        />
        <input
          name="password"
          type="password"
          placeholder="Пароль"
          value={userForm.password}
          onChange={handleUserChange}
        />
        <select name="role" value={userForm.role} onChange={handleUserChange}>
          <option value="customer">Клієнт</option>
          <option value="manager">Менеджер</option>
          <option value="admin">Адмін</option>
        </select>
        <label>
          Аватар:
          <input type="file" name="avatar" onChange={handleUserAvatarChange} />
        </label>
        {avatarPreview && (
          <div>
            <p>Попередній перегляд аватара:</p>
            <img
              src={avatarPreview}
              alt="avatar preview"
              style={{ width: 100, height: 100, objectFit: "cover" }}
            />
          </div>
        )}
        <button type="submit">Додати користувача</button>
      </form>

      <hr />
      <h2>Додати товар</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input name="name" placeholder="Назва" onChange={handleChange} />
        <input
          name="price"
          type="number"
          placeholder="Ціна"
          onChange={handleChange}
        />
        <select name="category" onChange={handleChange} defaultValue="">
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
        <input
          name="vendorCode"
          placeholder="Артикул"
          onChange={handleChange}
        />
        <input name="subcategory" placeholder="Підкатегорія" onChange={handleChange} />
        <textarea
          name="readMore"
          placeholder="Опис"
          onChange={handleChange}
        />
        <input
          name="sizes"
          placeholder="Розміри (через кому)"
          onChange={handleChange}
        />
        <input name="composition" placeholder="Склад" onChange={handleChange} />
        <label>
          <input
            type="checkbox"
            name="inStock"
            onChange={handleChange}
            defaultChecked
          />{" "}
          В наявності
        </label>
        <label>
          <input type="checkbox" name="isNewProduct" onChange={handleChange} />{" "}
          Новинка
        </label>
        <label>
          <input type="checkbox" name="promotion" onChange={handleChange} />{" "}
          Акція
        </label>
        <label>
          <input type="checkbox" name="isBestseller" onChange={handleChange} />{" "}
          Бестселер
        </label>
        <label>
          Фото (можна кілька):
          <input
            type="file"
            name="images"
            multiple
            onChange={handleFileChange}
          />
        </label>
        {imagePreviews.length > 0 && (
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {imagePreviews.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`preview-${idx}`}
                style={{ width: 100, height: 100, objectFit: "cover" }}
              />
            ))}
          </div>
        )}
        <button type="submit">Додати товар</button>
      </form>
    </div>
  );
};

export default CreatePage;
