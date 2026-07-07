import { IAuthInput } from '../../types/inputs';

const PriceInput = ({ register, errors, price, handleChange }: IAuthInput) => {
  return (
    <div className="form__block form__block__input_margin">
      <input
        className={
          errors.price
            ? "form__block__input form__block__input_error"
            : "form__block__input"
        }
        type="number"
        value={price}
        placeholder="Price*"
        autoComplete="off"
        {...register("price", {
          required: "Введіть ціну!",
          minLength: 1,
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

export default PriceInput;
