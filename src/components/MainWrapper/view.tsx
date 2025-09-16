import React from "react";
import { Box } from "@mui/material";
import { styles } from "./styles";

export const MainWrapper = ({ children }: { children: React.ReactNode }) => {
  return <Box sx={styles.wrapper}>{children}</Box>;
};
