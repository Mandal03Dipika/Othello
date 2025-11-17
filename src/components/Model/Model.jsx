import React from "react";
import useBoardContext from "../Board/context/features/useBoardContext";
import useLandingContext from "../../pages/Landing/context/features/useLandingContext";
import useBoardOnlineContext from "../BoardOnline/context/features/useBoardOnlineContext";

function Model() {
  const { multi } = useLandingContext();
  const online = useBoardOnlineContext();
  const offline = useBoardContext();
  const usedContext = multi ? online : offline;
  const { black, white, restart } = usedContext;

  return (
    <>
      <div className="fixed inset-0 flex items-center justify-center bg-[#3e475b9a] bg-opacity-60 z-50">
        <div className="bg-[#111827] border border-gray-700 text-white p-6 rounded-xl shadow-lg w-96 text-center transition-all duration-300 transform scale-100">
          <h2 className="text-xl font-semibold text-red-400 mb-2">
            {black != white ? "Game Over" : "It's a Draw"}
          </h2>
          {black != white ? (
            <>
              <h2 className="text-3xl font-semibold text-gray-200 mb-4">
                {black > white ? "Black Wins" : "White Wins"}
              </h2>
            </>
          ) : (
            <></>
          )}
          <p className="text-gray-300 mb-4">⚫ X {black}</p>
          <p className="text-gray-300 mb-6">⚪ X {white}</p>
          <div className="flex justify-center gap-4">
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg transition-transform duration-200 hover:scale-105"
              onClick={() => restart()}
            >
              Restart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Model;
