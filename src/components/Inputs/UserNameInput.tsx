import { IAuthInput } from '../../types/inputs';
import { nameValidationRules } from "../../lib/utils/inputs";

const UserNameInput = ({ register, errors, username, handleChange }: IAuthInput) => {
  return (
    <div className="form__block">
      <input
        className={
          errors.username
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="text"
        value={username}
        placeholder="Name*"
        autoComplete="off"
        {...register("username", {
          ...nameValidationRules("Неприпустиме значення!", "Введіть ім'я!"),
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

export default UserNameInput;
