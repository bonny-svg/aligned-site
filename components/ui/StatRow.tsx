type Stat = { value: string; label: string };

type Props = {
  stats: readonly Stat[];
};

export default function StatRow({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="font-mono text-4xl md:text-5xl font-bold text-[#2A2A2A] mb-1">
            {stat.value}
          </p>
          <p className="text-sm font-sans text-[#5A5A5A] uppercase tracking-wide">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
