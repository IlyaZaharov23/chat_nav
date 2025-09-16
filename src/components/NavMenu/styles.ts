import { black, hoverGray, white } from "constants/colors";

export const styles = {
  wrapper: {
    backgroundColor: white,
    width: "344px",
    height: "960px",
    borderRadius: "16px",
  },
  sectionsWrapper: {
    padding: "0.5rem 0",
  },
  sectionItemWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0.375rem 1rem",
    borderRadius: "16px",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: `${hoverGray}14`,
    },
  },
  headTitle: {
    fontSize: "1.125rem",
    fontWeight: "700",
    color: black,
    padding: "1rem",
  },
  buttonWrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 1rem",
    margin: "1rem 0",
  },
  button: {
    "&.MuiButtonBase-root": {
      borderRadius: "8px",
      boxShadow: "none",
    },
  },
};
