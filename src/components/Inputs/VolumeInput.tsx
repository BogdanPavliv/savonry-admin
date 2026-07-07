import { IAuthInput } from "../../types/inputs";

const VolumeInput = ({ register, errors, volume, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <input
        className={
          errors.volume
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="text"
        value={volume}
        placeholder="Volume*"
        autoComplete="off"
        {...register("volume", {
          required: "Введіть об'єм для товару!",
          minLength: 2,
          maxLength: 5,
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

export default VolumeInput;
