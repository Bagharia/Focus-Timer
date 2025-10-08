export function startTimer(onTick) {
  let time = 0;
  const interval = setInterval(() => {
    time += 1;
    onTick(time);
  }, 1000);

  return () => clearInterval(interval);
}
