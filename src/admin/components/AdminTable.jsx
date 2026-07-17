const AdminTable = ({
  columns,
  rows,
  rowKey,
  selectedIds = [],
  onToggleSelect,
  onToggleSelectAll,
  actions,
  emptyMessage = "No records available.",
}) => {
  const allSelected = rows.length > 0 && rows.every((row) => selectedIds.includes(String(row[rowKey])));

  return (
    <div className="overflow-hidden rounded-[28px] border border-emerald-100 bg-white shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            <tr>
              <th className="px-5 py-4">
                <input type="checkbox" checked={allSelected} onChange={(event) => onToggleSelectAll?.(event.target.checked)} />
              </th>
              {columns.map((column) => (
                <th key={column.key} className="px-5 py-4">{column.label}</th>
              ))}
              {actions ? <th className="px-5 py-4">Actions</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 2} className="px-5 py-12 text-center text-slate-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row[rowKey]} className="hover:bg-emerald-50/40">
                  <td className="px-5 py-4 align-top">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(String(row[rowKey]))}
                      onChange={(event) => onToggleSelect?.(row[rowKey], event.target.checked)}
                    />
                  </td>
                  {columns.map((column) => (
                    <td key={column.key} className="px-5 py-4 align-top text-slate-700">
                      {typeof column.render === "function" ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                  {actions ? <td className="px-5 py-4 align-top">{actions(row)}</td> : null}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminTable;
