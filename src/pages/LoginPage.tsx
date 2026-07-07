import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/store";
import { loginUser } from "../redux/features/auth/authSlice";
import { Navigate } from "react-router-dom";
import { useAuthForm } from "../hooks/useAuthForm";
import LoginUserEmailInput from "../components/Inputs/LoginUserEmailInput";
import LoginUserPasswordInput from "../components/Inputs/LoginUserPasswordInput";
import { IInputs } from "../types/inputs";
import "../styles/login/login.scss";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const { token, isLoading, status } = useSelector(
    (state: RootState) => state.auth
  );

  const { register, errors, handleSubmit } = useAuthForm();

  const handleSave = (data: IInputs) => {
    dispatch(loginUser({ email: data.email, password: data.password }));
  };

  if (token) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login__wrapper">
      <div className="login-container">
        <div className="login__content_wrapper">
          <div className="login__content">
            <div className="login__avatar_wrapper">
              <div className="login__avatar_content">
                <img className="login__img" src="/lock.svg" alt="lock" />
              </div>
            </div>
            <form onSubmit={handleSubmit(handleSave)} className="login__form">
              <div className="login__form_content">
                <LoginUserEmailInput
                  register={register}
                  errors={errors}
                  email={email}
                  handleChange={(value: string) => setEmail(value)}
                />
                <LoginUserPasswordInput
                  register={register}
                  errors={errors}
                  password={password}
                  handleChange={(value: string) => setPassword(value)}
                />
                <br />
                <button
                  type="submit"
                  className="login__button"
                  disabled={isLoading}
                >
                  {isLoading ? "Вхід..." : "Увійти"}
                </button>
              </div>
            </form>
          </div>
        </div>
        {status && <p className="login__status">{status}</p>}
      </div>
    </div>
  );
}
