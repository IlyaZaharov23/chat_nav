import {
  hoverGray,
  channelNameGray,
  chatNameGray,
  white,
} from "constants/colors";

export const styles = {
  wrapper: (hasUnread: boolean, isSelected: boolean) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: "16px",
    margin: "0 0.5rem",
    padding: "0.375rem 0.5rem",
    maxHeight: "32px",
    fontWeight: hasUnread ? "700" : "400",
    fontSize: "0.938rem",
    color: hasUnread ? hoverGray : channelNameGray,
    backgroundColor: isSelected ? `${hoverGray}14` : white,
    "&:hover": {
      backgroundColor: `${hoverGray}14`,
      cursor: "pointer",
      fontWeight: "400",
      color: hoverGray,
    },
  }),
  chat: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flex: "1 1 auto",
    minWidth: 0,
  },
  hashIcon: {
    width: "20px",
  },
  channelName: (notifications: boolean) => ({
    fontSize: "inherit",
    fontWeight: "inherit",
    color: notifications ? "inherit" : chatNameGray,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    flex: "1 1 auto",
    minWidth: 0,
  }),
};
