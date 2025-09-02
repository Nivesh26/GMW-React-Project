import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  name: string;
  email: string;
  phone: string;
  password: string;
}

interface UserState {
  users: User[];
}

const initialState: UserState = {
  users: [],
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },
    deleteUser: (state, action: PayloadAction<number>) => {
      // delete user by index
      state.users.splice(action.payload, 1);
    },
    editUser: (
      state,
      action: PayloadAction<{ index: number; updates: Partial<User> }>
    ) => {
      const { index, updates } = action.payload;
      if (state.users[index]) {
        state.users[index] = { ...state.users[index], ...updates };
      }
    },
  },
});

export const { addUser, deleteUser, editUser } = userSlice.actions;
export default userSlice.reducer;
