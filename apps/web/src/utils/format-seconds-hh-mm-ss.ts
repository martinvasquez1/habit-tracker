export function formatSecondsToHHMMSS(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const finalSeconds = seconds % 60;

  const pad = (num: number): string => String(num).padStart(2, '0');

  let hoursPart = '';

  if (hours > 0) {
    hoursPart = pad(hours) + ':';
  }

  return `${hoursPart}${pad(minutes)}:${pad(finalSeconds)}`;
}
