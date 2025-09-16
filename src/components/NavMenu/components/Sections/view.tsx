import { Box } from "@mui/material";
import { getSections } from "store/chatsSlice/selectors";
import { useAppSelector } from "store/hooks";
import { SectionItem } from "./components/SectionItem";
import { styles } from "./styles";

export const Sections = () => {
  const sections = useAppSelector(getSections);
  return (
    <Box sx={styles.wrapper}>
      {sections.map((section) => (
        <SectionItem section={section} key={section.id} />
      ))}
    </Box>
  );
};
