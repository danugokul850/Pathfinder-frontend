const Loader = ({ fullScreen = false }) => {
  return (
    <div className={`flex flex-col items-center justify-center gap-4 ${fullScreen ? 'h-screen w-screen bg-base-100' : 'h-64'}`}>
      <span className="loading loading-bars loading-lg text-primary"></span>
      <p className="text-sm font-medium animate-pulse">Loading PathFinder...</p>
    </div>
  );
};

export default Loader;