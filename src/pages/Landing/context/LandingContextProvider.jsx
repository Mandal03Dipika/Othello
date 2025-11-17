import { useState } from "react";
import LandingContext from "./LandingContext";
import { useNavigate } from "react-router-dom";

const LandingContextProvider = ({ children }) => {
  const [ai, setAi] = useState(false);
  const navigate = useNavigate();
  const [multi, setMulti] = useState(false);

  const playChoose = (choice) => {
    setAi(choice);
    return navigate("/game");
  };

  const playOnline = () => {
    setMulti(true);
    return navigate("/game/online");
  };

  return (
    <LandingContext.Provider value={{ playChoose, ai, playOnline, multi }}>
      {children}
    </LandingContext.Provider>
  );
};

export default LandingContextProvider;
