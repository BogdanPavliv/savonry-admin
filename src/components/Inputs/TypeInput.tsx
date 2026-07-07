import { IAuthInput } from "../../types/inputs";

const TypeInput = ({ register, errors, type, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <input
        className={
          errors.type
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="text"
        value={type}
        placeholder="Type*"
        autoComplete="off"
        {...register("type", {
          required: "Введіть тип товару!",
          minLength: 2,
          maxLength: 50,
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

export default TypeInput;
