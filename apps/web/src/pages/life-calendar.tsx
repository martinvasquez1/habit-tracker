function LifeCalendarMonth() {
  return (
    <div className="bg-red-300 p-1 aspect-square bg-secondary border-1 border-border rounded-md"></div>
  );
}

export default function LifeCalendar() {
  const life_expectancy = 90;
  const months_per_year = 12;

  return (
    <div>
      <h1 className="font-bold text-2xl mb-6">Title here</h1>

      <div className="bg-card px-4 py-4 border border-border rounded-lg grid grid-cols-[repeat(36,minmax(0,1fr))] gap-1">
        {Array.from({ length: life_expectancy * months_per_year }).map((_, index) => (
          <LifeCalendarMonth key={index} />
        ))}
      </div>
    </div>
  );
}
