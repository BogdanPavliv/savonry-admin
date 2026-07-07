import { IAuthInput } from "../../types/inputs";

const ArticleInput = ({ register, errors, vendorCode, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <input
        className={
          errors.vendorCode
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="text"
        value={vendorCode}
        placeholder="Article*"
        autoComplete="off"
        {...register("vendorCode", {
          required: "Введіть код товару!",
          minLength: 2,
          maxLength: 10,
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

export default ArticleInput;
