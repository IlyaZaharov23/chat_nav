import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ChatsState, Chat, Section, Thread } from "./types";

const initialState: ChatsState = {
  sections: [],
  chats: [],
  threads: [],
  selectedThread: null,
  selectedChat: null,
};

export const chatSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    setSections: (state, action: PayloadAction<Section[]>) => {
      state.sections = action.payload;
    },
    changeSectionCollapsed: (state, action: PayloadAction<string>) => {
      const findedSection = state.sections.find(
        (section) => section.id === action.payload
      );
      if (findedSection) {
        findedSection.collapse = !findedSection.collapse;
      }
    },
    setChats: (state, action: PayloadAction<Chat[]>) => {
      state.chats = action.payload;
    },
    setThreads: (state, action: PayloadAction<Thread[]>) => {
      state.threads = action.payload;
    },
    setSelectedThread: (state, action: PayloadAction<Thread | null>) => {
      state.selectedThread = action.payload;
    },
    setSelectedChat: (state, action: PayloadAction<Chat | null>) => {
      state.selectedChat = action.payload;
    },
    resetChatUnread: (state, action: PayloadAction<string>) => {
      const findedChat = state.chats.find((chat) => chat.id === action.payload);
      if (findedChat) {
        findedChat.unread = 0;
      }
    },
    resetThreadUnread: (state, action: PayloadAction<string>) => {
      const findedThread = state.threads.find(
        (thread) => thread.id === action.payload
      );
      if (findedThread) {
        findedThread.unread = 0;
      }
    },
    resetChatMention: (state, action: PayloadAction<string>) => {
      const findedChat = state.chats.find((chat) => chat.id === action.payload);
      if (findedChat) {
        findedChat.mention = !findedChat.mention;
      }
    },
    resetThreadMention: (state, action: PayloadAction<string>) => {
      const findedThread = state.threads.find(
        (thread) => thread.id === action.payload
      );
      if (findedThread) {
        findedThread.mention = !findedThread.mention;
      }
    },
  },
});
