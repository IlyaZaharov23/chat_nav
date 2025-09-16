import { Box, Typography } from "@mui/material";
import { styles } from "./styles";

export const UnreadCounter = ({ count }: { count: number }) => {
  return (
    <Box sx={styles.wrapper}>
      <Typography sx={styles.value}>{count}</Typography>
    </Box>
  );
};
