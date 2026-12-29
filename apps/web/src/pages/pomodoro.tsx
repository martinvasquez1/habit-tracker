import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Mode = 'pomodoro' | 'shortBreak' | 'longBreak';

export default function Pomodoro() {
  const { t } = useTranslation();

  const [mode, setMode] = useState<Mode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25);
  const [isRunning, setIsRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);

  const longBreakInterval = 3;
  const oneSecondInMilliseconds = 1000;

  useEffect(() => {
    if (!isRunning) return;

    if (timeLeft <= 0) {
      const isModeABreak = mode === 'shortBreak' || mode === 'longBreak';
      if (isModeABreak) {
        setCompletedPomodoros((prev) => prev + 1);
        setMode('pomodoro');
        setTimeLeft(25);
      } else {
        const isNotFirstPomodoro = completedPomodoros !== 0;
        const isMultipleOfLongBreakInterval = completedPomodoros % longBreakInterval === 0;
        const isTimeForLongBreak = isMultipleOfLongBreakInterval && isNotFirstPomodoro;
        if (isTimeForLongBreak) {
          setMode('longBreak');
          setTimeLeft(15);
        } else {
          setMode('shortBreak');
          setTimeLeft(5);
        }
      }

      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, oneSecondInMilliseconds);

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, completedPomodoros]);

  return (
    <div>
      <h1 className="font-bold text-2xl mb-6">{t('pomodoro.title')}</h1>
      <div className="px-44">
        <div className="relative w-full aspect-square bg-pink-400 rounded-full flex items-center justify-center">
          <div className="w-[94%] aspect-square bg-background rounded-full"></div>
          <p className="absolute text-7xl">{timeLeft}</p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="flex justify-between w-1/3">
          <Button
            type="button"
            variant="default"
            className="aspect-square h-20"
            onClick={() => setIsRunning((prev) => !prev)}
          >
            {isRunning ? <Pause /> : <Play />}
          </Button>
        </div>
      </div>
      {mode}
      <div>{completedPomodoros}</div>
    </div>
  );
}
