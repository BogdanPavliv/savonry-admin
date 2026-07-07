import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../../utils/axios"; // твій axios інстанс

interface User {
  _id: string;
  email: string;
  username: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  status: string | null;
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("token") || null,
  isLoading: false,
  status: null,
};

// Логін
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await axios.post("/auth/login", { email, password });

      if (!data.token) {
        return rejectWithValue(data.message || "Помилка входу");
      }

      localStorage.setItem("token", data.token);
      return data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Помилка з'єднання з сервером"
      );
    }
  }
);

// Отримати інформацію про поточного користувача
export const getMe = createAsyncThunk(
  "auth/getMe",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("/auth/me");

      if (!data.user) {
        return rejectWithValue(data.message || "Помилка отримання користувача");
      }

      return data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Помилка з'єднання з сервером"
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLoading = false;
      state.status = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.status = null;
      })
    builder.addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.status = action.payload.message;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
    builder.addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.status = (action.payload as string) || "Помилка входу";
      });
    // getMe
    builder.addCase(getMe.pending, (state) => {
      state.isLoading = true;
      state.status = null;
    });
    builder.addCase(getMe.fulfilled, (state, action) => {
      state.isLoading = false;
      state.status = null;
      state.user = action.payload?.user;
      state.token = action.payload?.token;
    });
    builder.addCase(getMe.rejected, (state, action) => {
      state.isLoading = false;
      state.status = (action.payload as string) || "Неавторизовано";
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
