import { channelNameGray, hoverGray } from "constants/colors";
export const styles = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: "0.125rem 0.5rem",
    margin: "1rem 0.5rem 0",
  },
  sectionHover: {
    borderRadius: "16px",
    "&:hover": {
      backgroundColor: `${hoverGray}14`,
      cursor: "pointer",
    },
  },
  arrowIcon: {
    width: "24px",
    height: "24px",
    color: channelNameGray,
    marginLeft: "0.625rem",
  },
  sectionName: {
    fontSize: "0.938rem",
    fontWeight: "400",
    color: channelNameGray,
  },
};
