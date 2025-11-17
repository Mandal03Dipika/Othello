import { Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing/Landing";
import LandingContextProvider from "./pages/Landing/context/LandingContextProvider";
import Game from "./pages/Game/Game";
import GameOnline from "./pages/GameOnline/GameOnline";

function App() {
  return (
    <>
      <LandingContextProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/game" element={<Game />} />
          <Route path="/game/online" element={<GameOnline />} />
        </Routes>
      </LandingContextProvider>
    </>
  );
}

export default App;
