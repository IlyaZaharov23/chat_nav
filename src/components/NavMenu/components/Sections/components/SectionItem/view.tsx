import { Box, Typography } from "@mui/material";
import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import KeyboardArrowRightOutlinedIcon from "@mui/icons-material/KeyboardArrowRightOutlined";
import { Section } from "store/chatsSlice/types";
import { useAppDispatch } from "store/hooks";
import { changeSectionCollapsed } from "store/chatsSlice/actions";
import { HashIcon } from "components/HashIcon";

import { styles } from "./styles";
import { Chats } from "../Chats";

export const SectionItem = ({ section }: { section: Section }) => {
  const dispatch = useAppDispatch();
  const hasTitle = section.title.length > 0;
  const isSectionCollapsed = section.collapse;
  const handleSectionClick = () => {
    if (hasTitle) {
      dispatch(changeSectionCollapsed(section.id));
    }
  };
  return (
    <>
      <Box
        sx={{ ...styles.wrapper, ...(hasTitle && styles.sectionHover) }}
        onClick={handleSectionClick}
      >
        {!hasTitle && <HashIcon />}
        <Typography sx={styles.sectionName}>
          {section.title || "Канал_все_секции"}
        </Typography>
        {hasTitle && (
          <>
            {isSectionCollapsed ? (
              <KeyboardArrowRightOutlinedIcon sx={styles.arrowIcon} />
            ) : (
              <KeyboardArrowDownOutlinedIcon sx={styles.arrowIcon} />
            )}
          </>
        )}
      </Box>
      {!isSectionCollapsed && <Chats sectionId={section.id} />}
    </>
  );
};
