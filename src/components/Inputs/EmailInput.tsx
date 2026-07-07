import { IAuthInput } from "../../types/inputs";
import { emailValidationRules } from "../../lib/utils/inputs";

const EmailInput = ({ register, errors, email, handleChange }: IAuthInput) => {
  return (
    <div className="form__block">
      <input
        className={
          errors.email
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="text"
        value={email}
        placeholder="Email*"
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

export default EmailInput;
