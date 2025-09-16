import { Box, Typography } from "@mui/material";
import { styles } from "./styles";

export const HeadSection = ({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) => {
  return (
    <Box sx={styles.wrapper}>
      {icon}
      <Typography sx={styles.title}>{title}</Typography>
    </Box>
  );
};
