import { getChats, getSelectedChat } from "store/chatsSlice/selectors";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { ChatsUtil } from "utils/ChatsUtils";
import { Box, Typography } from "@mui/material";
import { styles } from "./styles";
import { HashIcon } from "components/HashIcon";
import { Fragment, useCallback, useMemo } from "react";
import { Threads } from "./components/Threads";
import { UnreadCounter } from "components/UnreadCounter";
import { Chat } from "store/chatsSlice/types";
import {
  resetChatMention,
  resetChatUnread,
  setSelectedChat,
  setSelectedThread,
} from "store/chatsSlice/actions";

export const Chats = ({ sectionId }: { sectionId: string }) => {
  const chats = useAppSelector(getChats);
  const selectedChat = useAppSelector(getSelectedChat);
  const dispatch = useAppDispatch();
  const sectionChats = useMemo(
    () => ChatsUtil.chatsFilterBySectionId(sectionId, chats),
    [chats, sectionId]
  );

  const handleSelectChat = useCallback(
    (chat: Chat) => {
      dispatch(setSelectedChat(chat));
      if (chat.unread > 0) {
        dispatch(resetChatUnread(chat.id));
      }
      if (chat.mention) {
        dispatch(resetChatMention(chat.id));
      }
      dispatch(setSelectedThread(null));
      console.log(chat.id);
    },
    [dispatch]
  );

  return (
    <>
      {sectionChats.map((chat) => (
        <Fragment key={chat.id}>
          <Box
            key={chat.id}
            sx={styles.wrapper(chat.unread > 0, selectedChat?.id === chat.id)}
            onClick={() => handleSelectChat(chat)}
          >
            <Box sx={styles.chat}>
              <HashIcon />
              <Typography sx={styles.channelName(chat.notification)}>
                {chat.title}
              </Typography>
            </Box>
            {chat.unread > 0 && <UnreadCounter count={chat.unread} />}
          </Box>
          <Threads chatId={chat.id} />
        </Fragment>
      ))}
    </>
  );
};
