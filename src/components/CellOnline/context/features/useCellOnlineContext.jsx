import { useContext } from "react";
import CellOnlineContext from "../CellOnlineContext";

const useCellOnlineContext = () => {
  return useContext(CellOnlineContext);
};

export default useCellOnlineContext;
