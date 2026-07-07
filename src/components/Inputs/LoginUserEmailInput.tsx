import { IAuthInput } from "../../types/inputs";
import { emailValidationRules } from "../../lib/utils/inputs";

const LoginUserEmailInput = ({ register, errors, email, handleChange }: IAuthInput) => {
  return (
    <div className="login__input_wrapper">
      <input
        className={
          errors.email
            ? "login__input login__input_error"
            : "login__input"
        }
        type="text"
        value={email}
        placeholder="Email"
        autoComplete="off"
        {...register(
          'email',
          {
            ...emailValidationRules("Неправильний Email!","Введіть email!"),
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

export default LoginUserEmailInput;
