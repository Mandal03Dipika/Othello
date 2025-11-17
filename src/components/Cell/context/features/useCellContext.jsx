import { useContext } from "react";
import CellContext from "../CellContext";

const useCellContext = () => {
  return useContext(CellContext);
};

export default useCellContext;
