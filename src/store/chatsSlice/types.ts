export interface Section {
  id: string;
  title: string;
  position: number;
  collapse: boolean;
}
export interface Chat {
  id: string;
  section_id: string;
  title: string;
  position: number;
  lastmessage: number;
  unread: number;
  notification: boolean;
  mention: boolean;
  threads?: Thread[];
}

export interface Thread {
  chat_id: string;
  id: string;
  title: string;
  position: number;
  lastmessage: number;
  unread: number;
  notification: boolean;
  mention: boolean;
}

export interface ChatsState {
  sections: Section[];
  chats: Chat[];
  threads: Thread[];
  selectedThread: Thread | null;
  selectedChat: Chat | null;
}
