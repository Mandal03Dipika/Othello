import "./Piece.css";

function Piece({ cell, design }) {
  return (
    <>
      <div
        className={`w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full transition-transform duration-300 ${design} 
        ${cell.flip ? "animate-flip" : ""}
           ${
             cell.piece === "black"
               ? "bg-gray-700"
               : cell.piece === "white"
               ? "bg-gray-300"
               : ""
           }`}
      ></div>
    </>
  );
}

export default Piece;
