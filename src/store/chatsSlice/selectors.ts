import { RootState } from "../store";

export const getSections = (state: RootState) => state.chats.sections;
export const getChats = (state: RootState) => state.chats.chats;
export const getThreads = (state: RootState) => state.chats.threads;
export const getSelectedThread = (state: RootState) =>
  state.chats.selectedThread;
export const getSelectedChat = (state: RootState) => state.chats.selectedChat;
