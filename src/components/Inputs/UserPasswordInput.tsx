import { IAuthInput } from "../../types/inputs";

const UserPasswordInput = ({ register, errors, password, handleChange }: IAuthInput) => {
    console.log(password);
    
  return (
    <div className="form__block">
      <input
        className={
          errors.password
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="password"
        value={password}
        placeholder="Password*"
        autoComplete="off"
        {...register("password", {
          required: "Введіть пароль!",
          minLength: 4,
          maxLength: 40,
          onChange: (e) => {
            if (handleChange) {
              handleChange(e.target.value); // ✅ тепер змінюється state у UserPage
            }
          },
        })}
      />
    </div>
  );
};

export default UserPasswordInput;
