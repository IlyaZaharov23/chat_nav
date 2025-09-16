import { configureStore } from "@reduxjs/toolkit";
import { chatSlice } from "./chatsSlice/reducers";

export const store = configureStore({
  reducer: {
    chats: chatSlice.reducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
