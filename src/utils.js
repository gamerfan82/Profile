export const formatFileSizeDisplay = value => {
  if (value < 1024) {
    return `${value} KB`;
  }
  return `${parseFloat((value / 1024).toFixed(1))} MB`;
};

export const openUrlInNewTab = (url, name) => {
  if (!url) {
    if (name) {
      console.log(`URL for ${name} not found`);
    }
    return;
  }
  const win = window.open(url, "_blank");
  win.focus();
};

export const withDarkMode = (isDark, className) =>
  isDark ? `dark-mode ${className}` : className;
