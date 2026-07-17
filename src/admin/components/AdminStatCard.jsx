const AdminStatCard = ({ title, value, note, trend, icon }) => {
  return (
    <div className="rounded-[24px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">{title}</p>
          <div className="mt-3 text-3xl font-black text-slate-900">{value}</div>
          <p className="mt-2 text-sm text-slate-500">{note}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          {icon}
        </div>
      </div>
      {trend ? <div className="mt-4 text-xs font-semibold text-emerald-700">{trend}</div> : null}
    </div>
  );
};

export default AdminStatCard;
