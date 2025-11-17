import { useContext } from "react";
import ComputerCellContext from "../ComputerCellContext";

const useComputerCellContext = () => {
  return useContext(ComputerCellContext);
};

export default useComputerCellContext;
