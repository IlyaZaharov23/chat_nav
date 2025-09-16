import { createAppAsyncThunk } from "../hooks";
import { chatSlice } from "./reducers";
import { Thread, Chat, Section } from "./types";
import axios from "axios";

const API_ROOT = "https://api.lenzaos.com/";

export const {
  setSections,
  setChats,
  setThreads,
  changeSectionCollapsed,
  setSelectedThread,
  setSelectedChat,
  resetChatUnread,
  resetThreadUnread,
  resetChatMention,
  resetThreadMention,
} = chatSlice.actions;

export const getSectionsList = createAppAsyncThunk(
  "chatsSlice/getChats",
  async (_: void, thunkApi) => {
    try {
      const response = await axios.get(`${API_ROOT}section?v=0.0`);
      thunkApi.dispatch(setSections(response.data.response as Section[]));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      return thunkApi.rejectWithValue(message);
    }
  }
);

export const getChatsList = createAppAsyncThunk(
  "chatsSlice/getChatsList",
  async (_: void, thunkApi) => {
    try {
      const response = await axios.get(`${API_ROOT}chat?v=0.0`);
      thunkApi.dispatch(setChats(response.data.response as Chat[]));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      return thunkApi.rejectWithValue(message);
    }
  }
);

export const getThreadsList = createAppAsyncThunk(
  "chatsSlice/getActiveBranches",
  async (_: void, thunkApi) => {
    try {
      const response = await axios.get(`${API_ROOT}thread?v=0.0`);
      thunkApi.dispatch(setThreads(response.data.response as Thread[]));
      return response.data.response;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      return thunkApi.rejectWithValue(message);
    }
  }
);
