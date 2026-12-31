import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

import { buildStyles, CircularProgressbar } from 'react-circular-progressbar';

import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Mode = 'pomodoro' | 'shortBreak' | 'longBreak';

const modesTimeInSeconds = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

function formatSecondsToHHMMSS(seconds: number): string {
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

export default function Pomodoro() {
  const { t } = useTranslation();

  const [mode, setMode] = useState<Mode>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(modesTimeInSeconds[mode]);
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
        setTimeLeft(modesTimeInSeconds['pomodoro']);
      } else {
        const isNotFirstPomodoro = completedPomodoros !== 0;
        const isMultipleOfLongBreakInterval = completedPomodoros % longBreakInterval === 0;
        const isTimeForLongBreak = isMultipleOfLongBreakInterval && isNotFirstPomodoro;
        if (isTimeForLongBreak) {
          setMode('longBreak');
          setTimeLeft(modesTimeInSeconds['longBreak']);
        } else {
          setMode('shortBreak');
          setTimeLeft(modesTimeInSeconds['shortBreak']);
        }
      }

      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, oneSecondInMilliseconds);

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, completedPomodoros]);

  const percentage = (timeLeft / modesTimeInSeconds[mode]) * 100;
  const formattedTime = formatSecondsToHHMMSS(timeLeft);

  let pomodoroColor;
  let pomodoroTextColor;

  if (mode === 'pomodoro') {
    pomodoroColor = 'var(--pomodoro-main)';
    pomodoroTextColor = 'text-pomodoro-main';
  } else if (mode === 'shortBreak') {
    pomodoroColor = 'var(--pomodoro-short-break)';
    pomodoroTextColor = 'text-pomodoro-short-break';
  } else {
    pomodoroColor = 'var(--pomodoro-long-break)';
    pomodoroTextColor = 'text-pomodoro-long-break';
  }

  const flickerFreePathTransition = percentage >= 99 ? 'none' : 'stroke-dashoffset 0.5s ease 0s';

  return (
    <div>
      <h1 className="font-bold text-2xl mb-6">{t('pomodoro.title')}</h1>
      <div className="px-6 sm:px-14 md:px-16 lg:px-42">
        <CircularProgressbar
          value={percentage}
          text={formattedTime}
          strokeWidth={4}
          styles={buildStyles({
            textColor: 'var(--foreground)',
            pathColor: pomodoroColor,
            trailColor: 'var(--muted)',
            textSize: '0.7rem',
            pathTransition: flickerFreePathTransition,
          })}
        />
      </div>
      <div className={`${pomodoroTextColor} text-center text-xl mt-7 font-bold`}>
        {mode === 'pomodoro' ? 'FOCUS' : mode === 'shortBreak' ? 'SHORT BREAK' : 'LONG BREAK'}
      </div>
      <div className="flex items-center justify-center pt-10">
        <div className="flex justify-between items-center gap-4">
          <Button
            type="button"
            variant="ghost"
            className="rounded-full h-20 aspect-square"
            onClick={() => setTimeLeft(modesTimeInSeconds[mode])}
          >
            <RotateCcw />
          </Button>

          <Button
            type="button"
            variant="outline"
            className="aspect-square h-20 rounded-full"
            onClick={() => setIsRunning((prev) => !prev)}
          >
            {isRunning ? <Pause /> : <Play />}
          </Button>

          <Button
            type="button"
            variant="ghost"
            className="rounded-full h-20 aspect-square"
            onClick={() => setTimeLeft(0)}
          >
            <SkipForward />
          </Button>
        </div>
      </div>
      <div className="text-center mt-7">
        <div className="text-sm">Pomodoros completed: {completedPomodoros}</div>
      </div>
    </div>
  );
}
