import { useContext } from "react";
import BoardOnlineContext from "../BoardOnlineContext";

const useBoardOnlineContext = () => {
  return useContext(BoardOnlineContext);
};

export default useBoardOnlineContext;
