import useLandingContext from "./context/features/useLandingContext";

function Landing() {
  const { playChoose, playOnline } = useLandingContext();
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-green-400/20 to-transparent blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-56 h-56 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-green-500/30 rounded-full blur-3xl"></div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-center animate-pulse drop-shadow-xl">
          Play Othello Online
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 mt-4 text-center max-w-md sm:max-w-xl md:max-w-2xl px-4">
          Challenge your friends or play against AI in this classic strategy
          game. Outsmart your opponent and dominate the board!
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            className="cursor-pointer bg-blue-500 hover:bg-blue-600 text-white text-base sm:text-lg px-5 sm:px-6 py-3 rounded-2xl shadow-xl transform hover:scale-105 transition duration-300"
            onClick={() => playChoose(true)}
          >
            Play with AI
          </button>
          <button
            className="cursor-pointer bg-red-500 hover:bg-red-600 text-white text-base sm:text-lg px-5 sm:px-6 py-3 rounded-2xl shadow-xl transform hover:scale-105 transition duration-300"
            onClick={() => playChoose(false)}
          >
            Play with Friends
          </button>
          {/* <button
            className="cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white text-base sm:text-lg px-5 sm:px-6 py-3 rounded-2xl shadow-xl transform hover:scale-105 transition duration-300"
            onClick={() => playOnline()}
          >
            Play Online
          </button> */}
        </div>
      </div>
    </>
  );
}

export default Landing;
