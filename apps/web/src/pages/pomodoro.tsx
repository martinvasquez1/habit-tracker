import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';

import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Pomodoro() {
  const { t } = useTranslation();

  const [time, setTime] = useState(100);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTime((prev) => (prev -= 1));
      console.log(time);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div>
      <h1 className="font-bold text-2xl mb-6">{t('pomodoro.title')}</h1>
      <div className="px-44">
        <div className="relative w-full aspect-square bg-pink-400 rounded-full flex items-center justify-center">
          <div className="w-[94%] aspect-square bg-background rounded-full"></div>
          <p className="absolute text-7xl">{time}</p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="flex justify-between w-1/3">
          <Button type="button" variant="default" className="aspect-square h-20">
            {isRunning ? <Play /> : <Pause />}
          </Button>
          <Button
            type="button"
            variant="default"
            className="aspect-square h-20"
            onClick={() => setIsRunning((prev) => !prev)}
          >
            <Play />
          </Button>
          <Button type="button" variant="default" className="aspect-square h-20">
            <Play />
          </Button>
        </div>
      </div>
    </div>
  );
}
