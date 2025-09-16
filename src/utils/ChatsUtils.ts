import { Chat, Thread } from "../store/chatsSlice/types";

export class ChatsUtil {
  private static intervalId: NodeJS.Timeout | null = null;
  private static callback:
    | ((updatedChats: Chat[], updatedThreads: Thread[]) => void)
    | null = null;
  private static currentChats: Chat[] = [];
  private static currentThreads: Thread[] = [];

  static solveUnread(chatsUnread: number[]): number {
    if (chatsUnread.length === 0) return 0;
    return chatsUnread.reduce((acc, chatUnread) => acc + chatUnread);
  }

  static chatsFilterBySectionId(sectionId: string, chats: Chat[]): Chat[] {
    return chats.filter((chat) => chat.section_id === sectionId);
  }

  static threadsFilterByChatId(chatId: string, threads: Thread[]): Thread[] {
    return threads.filter((thread) => thread.chat_id === chatId);
  }

  static generateRandomMessages(): {
    updatedChats: Chat[];
    updatedThreads: Thread[];
  } {
    const targetType = Math.random() > 0.5 ? "chat" : "thread";
    let updatedChats = [...this.currentChats];
    let updatedThreads = [...this.currentThreads];

    if (targetType === "chat" && updatedChats.length > 0) {
      const randomIndex = Math.floor(Math.random() * updatedChats.length);
      updatedChats[randomIndex] = {
        ...updatedChats[randomIndex],
        unread: (updatedChats[randomIndex].unread || 0) + 1,
      };
    } else if (updatedThreads.length > 0) {
      const randomIndex = Math.floor(Math.random() * updatedThreads.length);
      updatedThreads[randomIndex] = {
        ...updatedThreads[randomIndex],
        unread: (updatedThreads[randomIndex].unread || 0) + 1,
      };
    }

    this.currentChats = updatedChats;
    this.currentThreads = updatedThreads;

    return { updatedChats, updatedThreads };
  }

  static startRandomMessagesGeneration(
    initialChats: Chat[],
    initialThreads: Thread[],
    callback: (updatedChats: Chat[], updatedThreads: Thread[]) => void,
    interval: number = 1000
  ): void {
    if (this.intervalId) {
      this.stopRandomMessagesGeneration();
    }

    this.currentChats = [...initialChats];
    this.currentThreads = [...initialThreads];
    this.callback = callback;

    this.intervalId = setInterval(() => {
      const { updatedChats, updatedThreads } = this.generateRandomMessages();
      if (this.callback) {
        this.callback(updatedChats, updatedThreads);
      }
    }, interval);
  }

  static stopRandomMessagesGeneration(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      this.callback = null;
      this.currentChats = [];
      this.currentThreads = [];
    }
  }

  static isGenerationActive(): boolean {
    return this.intervalId !== null;
  }
}
