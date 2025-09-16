import { chatNameGray, hoverGray, hoverThreadGray } from "constants/colors";

export const styles = {
  listItem: {
    padding: 0,
    marginLeft: "1rem",
  },
  list: {
    padding: 0,
  },
  wrapper: (mention: boolean, isMute: boolean) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.375rem 0.75rem",
    width: "268px",
    borderRadius: "16px",
    fontWeight: mention ? "700" : "400",
    color: isMute ? chatNameGray : hoverGray,
    "&:hover": {
      backgroundColor: hoverThreadGray,
      cursor: "pointer",
      fontWeight: "400",
      color: hoverGray,
    },
  }),
  selectedChannelWrapper: {
    backgroundColor: hoverThreadGray,
  },
  threadName: {
    fontSize: "0.938rem",
    fontWeight: "inherit",
    color: "inherit",
  },
  selectedThreadName: {
    fontWeight: "400",
    color: hoverGray,
  },
  clearThread: {
    fontWeight: "400",
    color: chatNameGray,
  },
  threadWithMention: {
    fontWeight: "700",
    color: hoverGray,
  },
  iconsBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
};
