import { IAuthInput } from "../../types/inputs";

const ReadMoreTextArea = ({ register, errors, readMore, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <textarea
        className={
          errors.readMore
            ? "form__block__textarea form__block__textarea_error"
            : "form__block__textarea"
        }
        value={readMore}
        placeholder="Read more*"
        autoComplete="off"
        {...register("readMore", {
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

export default ReadMoreTextArea;
