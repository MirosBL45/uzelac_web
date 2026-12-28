// Plain DOM overlay without three.js, so it can be shown before the 3D chunk is loaded.
// The parent must be positioned: the text starts at its center, 40px below the middle.
function Loader({ progress = 0 }) {
  return (
    <div className="absolute top-1/2 left-1/2 z-[16777271] flex flex-col items-center">
      {/* negative margin cancels the spinner height, so the text keeps its position */}
      <span className="canvas-loader -mb-2.5"></span>
      <p
        style={{
          fontSize: 14,
          color: "#f1f1f1",
          fontWeight: 800,
          marginTop: 40,
        }}
      >
        {progress.toFixed(2)}%
      </p>
    </div>
  );
}

export default Loader;
