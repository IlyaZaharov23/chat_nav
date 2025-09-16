import { Box, Typography, Divider, Button } from "@mui/material";
import { styles } from "./styles";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import MarkEmailUnreadOutlinedIcon from "@mui/icons-material/MarkEmailUnreadOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import { Sections } from "./components/Sections";
import { HeadSection } from "./components/HeadSection";
import { ChatsUtil } from "../../utils/ChatsUtils";
import { UnreadCounter } from "../UnreadCounter";
import { channelNameGray } from "../../constants/colors";
import { useMemo, useState, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "store/hooks";
import { getChats, getThreads } from "store/chatsSlice/selectors";
import { setChats, setThreads } from "store/chatsSlice/actions";
import { Chat, Thread } from "store/chatsSlice/types";

export const NavMenu = () => {
  const [generatorStarted, setGeneratorStarted] = useState<boolean>(false);
  const chats = useAppSelector(getChats);
  const threads = useAppSelector(getThreads);
  const dispatch = useAppDispatch();

  useEffect(() => {
    return () => {
      if (generatorStarted) {
        ChatsUtil.stopRandomMessagesGeneration();
      }
    };
  }, [generatorStarted]);

  const handleUpdateData = (updatedChats: Chat[], updatedThreads: Thread[]) => {
    dispatch(setChats(updatedChats));
    dispatch(setThreads(updatedThreads));
  };

  const handleGeneratorToggle = () => {
    if (generatorStarted) {
      ChatsUtil.stopRandomMessagesGeneration();
      setGeneratorStarted(false);
    } else {
      ChatsUtil.startRandomMessagesGeneration(chats, threads, handleUpdateData);
      setGeneratorStarted(true);
    }
  };

  const chatsUnread = useMemo(() => chats.map((chat) => chat.unread), [chats]);
  const threadUnread = useMemo(
    () => threads.map((thread) => thread.unread),
    [threads]
  );
  const chatsUnreadMessagesCount = useMemo(
    () => ChatsUtil.solveUnread(chatsUnread),
    [chatsUnread]
  );
  const threadsUnreadMessagesCount = useMemo(
    () => ChatsUtil.solveUnread(threadUnread),
    [threadUnread]
  );

  const unreadCount = useMemo(
    () => chatsUnreadMessagesCount + threadsUnreadMessagesCount,
    [chatsUnreadMessagesCount, threadsUnreadMessagesCount]
  );

  const headSections = useMemo(
    () => [
      {
        icon:
          unreadCount > 0 ? (
            <MarkEmailUnreadOutlinedIcon sx={{ color: channelNameGray }} />
          ) : (
            <EmailOutlinedIcon sx={{ color: channelNameGray }} />
          ),
        title: "Новые",
        showUnread: true,
      },
      {
        icon: <ChatOutlinedIcon sx={{ color: channelNameGray }} />,
        title: "Ветки",
        showUnread: false,
      },
    ],
    [unreadCount]
  );

  return (
    <Box sx={styles.wrapper}>
      <Typography sx={styles.headTitle}>TestMeServer</Typography>
      <Divider />
      <Box sx={styles.sectionsWrapper}>
        {headSections.map((section) => (
          <Box sx={styles.sectionItemWrapper} key={section.title}>
            <HeadSection icon={section.icon} title={section.title} />
            {section.showUnread && unreadCount > 0 && (
              <UnreadCounter count={unreadCount} />
            )}
          </Box>
        ))}
      </Box>
      <Divider />
      <Sections />
      <Box sx={styles.buttonWrapper}>
        <Button
          variant={generatorStarted ? "outlined" : "contained"}
          onClick={handleGeneratorToggle}
          sx={styles.button}
          fullWidth
          disableRipple
          disableFocusRipple
        >
          {generatorStarted ? "Stop" : "Start"}
        </Button>
      </Box>
    </Box>
  );
};
