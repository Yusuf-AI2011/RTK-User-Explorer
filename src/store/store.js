import { configureStore } from "@reduxjs/toolkit";
import usersSlice from "../reducer/usersReducer";

export const store = configureStore({
  reducer: {
    users: usersSlice,
  },
});
