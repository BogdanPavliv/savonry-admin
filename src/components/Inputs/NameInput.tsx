import { IAuthInput } from '../../types/inputs';

const NameInput = ({ register, errors, name, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <input
        className={
          errors.name
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="text"
        value={name}
        placeholder="Name*"
        autoComplete="off"
        {...register("name", {
          required: "Введіть ім'я!",
          minLength: 2,
          maxLength: 100,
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

export default NameInput;
