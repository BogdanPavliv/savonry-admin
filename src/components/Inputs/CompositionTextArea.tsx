import { IAuthInput } from "../../types/inputs";

const CompositionTextArea = ({ register, errors, composition, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <textarea
        className={
          errors.composition
            ? "form__block__textarea form__block__textarea_error"
            : "form__block__textarea"
        }
        value={composition}
        placeholder="Composition*"
        autoComplete="off"
        {...register("composition", {
          required: "Введіть опис товару!",
          minLength: 2,
          maxLength: 300,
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

export default CompositionTextArea;
