// src/redux/features/users/usersSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../../utils/axios";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "customer";
  phone?: string;
  avatar?: string;
  [key: string]: any;
}

interface UsersState {
  users: User[];
  loading: boolean;
  error: string | null;
  selectedUser?: User | null;
}

const initialState: UsersState = {
  users: [],
  loading: false,
  error: null,
  selectedUser: null,
};

export const fetchUsers = createAsyncThunk<User[]>(
  "users/fetchUsers",
  async () => {
    const { data } = await axios.get("/users");
    return data;
  }
);

export const fetchUserById = createAsyncThunk<User, string>(
  "users/fetchUserById",
  async (id, thunkAPI) => {
    try {
      const { data } = await axios.get(`/users/${id}`);
      return data;
    } catch (err: any) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Не вдалося завантажити користувача"
      );
    }
  }
);

export const createUser = createAsyncThunk<User, FormData>(
  "users/createUser",
  async (formData) => {
    const { data } = await axios.post("/users", formData);
    return data;
  }
);

export const updateUser = createAsyncThunk<
  User,
  { id: string; data: FormData }
>("users/updateUser", async ({ id, data }) => {
  const res = await axios.put(`/users/${id}`, data);
  return res.data;
});

export const deleteUser = createAsyncThunk<string, string>(
  "users/deleteUser",
  async (id) => {
    await axios.delete(`/users/${id}`);
    return id;
  }
);

export const deleteUserAvatar = createAsyncThunk<User, string>(
  "users/deleteUserAvatar",
  async (id) => {
    const { data } = await axios.delete(`/users/${id}/avatar`);
    return data.user;
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedUser = action.payload;
        const idx = state.users.findIndex((u) => u._id === action.payload._id);
        if (idx >= 0) {
          state.users[idx] = action.payload;
        } else {
          state.users.push(action.payload);
        }
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.users = state.users.map((u) =>
          u._id === action.payload._id ? action.payload : u
        );
        if (state.selectedUser?._id === action.payload._id) {
          state.selectedUser = action.payload;
        }
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u._id !== action.payload);
        if (state.selectedUser?._id === action.payload) {
          state.selectedUser = null;
        }
      })
      .addCase(deleteUserAvatar.fulfilled, (state, action) => {
        state.selectedUser = action.payload;
        state.users = state.users.map((u) =>
          u._id === action.payload._id ? action.payload : u
        );
      });
  },
});

export default usersSlice.reducer;
