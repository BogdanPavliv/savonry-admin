import { IAuthInput } from "../../types/inputs";

const LoginUserPasswordInput = ({ register, errors, password, handleChange }: IAuthInput) => {
  return (
    <div className="login__input_wrapper">
      <input
        className={
          errors.password 
            ? "login__input login__input_error" 
            : "login__input"
        }
        type="password"
        value={password}
        placeholder="Пароль"
        autoComplete="off"
        {...register(
         "password", 
          {
            required: "Введіть пароль!",
            minLength: 4,
            maxLength: 40,
            onChange: (e) => {
            if (handleChange) {
              handleChange(e.target.value); // ✅ тепер змінюється state у UserPage
            }
            },
          }
        )}
      />
    </div>
  );
};

export default LoginUserPasswordInput;
