import { IAuthInput } from "../../types/inputs";

const DescriptionTextArea = ({ register, errors, description, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <textarea
        className={
          errors.description
            ? "form__block__textarea form__block__textarea_error"
            : "form__block__textarea"
        }
        value={description}
        placeholder="Description*"
        autoComplete="off"
        {...register("description", {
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

export default DescriptionTextArea;
