import { Box } from "@mui/material";
import { styles } from "./styles";

export const MentionIcon = ({ symbol }: { symbol: string | number }) => {
  return (
    <Box sx={styles.wrapper}>
      <Box sx={styles.title}>{symbol}</Box>
    </Box>
  );
};
