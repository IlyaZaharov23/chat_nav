import { Box, Typography, List, ListItem } from "@mui/material";
import { Thread } from "store/chatsSlice/types";
import HorizontalRuleIcon from "@mui/icons-material/HorizontalRule";
import { MentionIcon } from "components/MentionIcon";
import { styles } from "./styles";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { getSelectedThread, getThreads } from "store/chatsSlice/selectors";
import {
  resetThreadMention,
  resetThreadUnread,
  setSelectedChat,
  setSelectedThread,
} from "store/chatsSlice/actions";
import { ChatsUtil } from "utils/ChatsUtils";
import { useCallback, useMemo } from "react";

export const Threads = ({ chatId }: { chatId: string }) => {
  const selectedThread = useAppSelector(getSelectedThread);
  const threads = useAppSelector(getThreads);
  const dispatch = useAppDispatch();

  const filteredThreads = useMemo(
    () => ChatsUtil.threadsFilterByChatId(chatId, threads),
    [threads, chatId]
  );

  const handleSelectThread = useCallback(
    (thread: Thread) => {
      dispatch(setSelectedThread(thread));
      if (thread.unread > 0) {
        dispatch(resetThreadUnread(thread.id));
      }
      if (thread.mention) {
        dispatch(resetThreadMention(thread.id));
      }
      dispatch(setSelectedChat(null));
      console.log(thread.id);
    },
    [dispatch]
  );

  return (
    <List sx={styles.list}>
      {filteredThreads.map((thread) => (
        <ListItem key={thread.id} sx={styles.listItem}>
          <HorizontalRuleIcon />
          <Box
            onClick={() => handleSelectThread(thread)}
            sx={{
              ...styles.wrapper(
                thread.mention || thread.unread > 0,
                !thread.notification
              ),
              ...(selectedThread?.id === thread.id &&
                styles.selectedChannelWrapper),
            }}
          >
            <Typography
              sx={{
                ...styles.threadName,
              }}
            >
              {thread.title}
            </Typography>
            <Box sx={styles.iconsBox}>
              {thread.mention && <MentionIcon symbol="@" />}
              {!!thread.unread && <MentionIcon symbol={thread.unread} />}
            </Box>
          </Box>
        </ListItem>
      ))}
    </List>
  );
};
