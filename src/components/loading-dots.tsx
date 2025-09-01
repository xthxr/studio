const LoadingDots = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="h-2 w-2 rounded-full bg-primary animate-pulse [animation-delay:-0.3s]"></div>
      <div className="h-2 w-2 rounded-full bg-primary animate-pulse [animation-delay:-0.15s]"></div>
      <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
    </div>
  );
};

export default LoadingDots;
