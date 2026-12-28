const ProgressBar = ({
  progress = 0,
  color = "bg-brand",
  height = "h-2",
  showLabel = false,
}) => {
  const safeProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full">
      <div className={`w-full overflow-hidden rounded-full bg-surface-light ${height}`}>
        <div
          className={`${color} ${height} rounded-full transition-all duration-500`}
          style={{ width: `${safeProgress}%` }}
        />
      </div>

      {showLabel && (
        <p className="mt-2 text-xs font-medium text-muted">
          {safeProgress}% completed
        </p>
      )}
    </div>
  );
};

export default ProgressBar;
