const getHeight = (value, maxValue) => (maxValue === 0 ? 0 : Math.max(4, (value / maxValue) * 100));

export const AdminBarChart = ({ title, subtitle, data }) => {
  const maxValue = Math.max(...data.map((item) => item.value), 0);

  return (
    <section className="rounded-[28px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>
        <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Live snapshot</div>
      </div>

      <div className="mt-6 flex h-56 items-end gap-3 overflow-x-auto pb-2">
        {data.map((item) => (
          <div key={item.label} className="flex min-w-[72px] flex-1 flex-col items-center gap-2">
            <div className="flex h-44 w-full items-end rounded-2xl bg-slate-50 px-2 py-2">
              <div
                className="w-full rounded-xl bg-gradient-to-t from-emerald-700 to-lime-400 transition-all duration-300"
                style={{ height: `${getHeight(item.value, maxValue)}%` }}
              />
            </div>
            <div className="text-center">
              <div className="text-sm font-bold text-slate-900">{item.value}</div>
              <div className="text-xs text-slate-500">{item.label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export const AdminMiniSparkline = ({ title, data }) => {
  const maxValue = Math.max(...data, 0);
  const points = data
    .map((value, index) => {
      const x = data.length === 1 ? 50 : (index / (data.length - 1)) * 100;
      const y = 100 - (maxValue === 0 ? 0 : (value / maxValue) * 100);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-[24px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-bold text-slate-900">{title}</div>
          <div className="mt-1 text-xs text-slate-500">Weekly movement</div>
        </div>
        <div className="text-xs font-semibold text-emerald-700">+12.4%</div>
      </div>

      <svg viewBox="0 0 100 100" className="mt-4 h-24 w-full text-emerald-600" preserveAspectRatio="none">
        <polyline fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" points={points} />
      </svg>
    </div>
  );
};
