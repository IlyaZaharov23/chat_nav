import "./App.css";
import { useAppDispatch } from "./store/hooks";
import {
  getSectionsList,
  getChatsList,
  getThreadsList,
} from "./store/chatsSlice/actions";
import { useEffect } from "react";
import { NavMenu } from "./components/NavMenu";
import { MainWrapper } from "./components/MainWrapper";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getSectionsList());
    dispatch(getChatsList());
    dispatch(getThreadsList());
  }, []);

  return (
    <MainWrapper>
      <NavMenu />
    </MainWrapper>
  );
}

export default App;
