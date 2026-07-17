import { useMemo, useState } from "react";
import { FaCheck, FaCopy, FaEdit, FaPlus, FaSearch, FaTrash } from "react-icons/fa";
import { formatCurrency } from "../data/adminSeedData";
import { adminModuleList, adminModules, adminStatusTone } from "../config/adminModules";
import { useAdminData } from "../context/AdminDataContext";
import AdminTable from "../components/AdminTable";
import AdminStatCard from "../components/AdminStatCard";
import { AdminBarChart, AdminMiniSparkline } from "../components/AdminChart";
import { toast } from "react-hot-toast";

const buildEmptyDraft = (moduleConfig) => ({ ...(moduleConfig.initialDraft || {}) });

const getSearchValue = (item, keys) => keys.map((key) => String(item?.[key] ?? "")).join(" ").toLowerCase();

const matchesFilter = (item, filterName, filterValue) => {
  if (!filterValue || filterValue === "All") {
    return true;
  }

  if (filterName === "rating") {
    return Number(item.rating || 0) >= Number(filterValue);
  }

  if (filterName === "stock") {
    if (filterValue === "Low") return Number(item.stock || 0) > 0 && Number(item.stock || 0) <= 30;
    if (filterValue === "Out") return Number(item.stock || 0) <= 0;
    return true;
  }

  return String(item?.[filterName] ?? "") === String(filterValue);
};

const getFilterOptions = (moduleKey, rows) => {
  const uniqueValues = (key) => ["All", ...new Set(rows.map((row) => String(row?.[key] ?? "")).filter(Boolean))];

  switch (moduleKey) {
    case "products":
      return {
        status: ["All", "Draft", "Published", "Archived"],
        category: uniqueValues("category"),
        brand: uniqueValues("brand"),
      };
    case "categories":
      return { status: ["All", "Active", "Inactive"] };
    case "brands":
      return { status: ["All", "Active", "Inactive"] };
    case "orders":
      return {
        status: ["All", "Pending", "Confirmed", "Packed", "Shipped", "Delivered", "Cancelled", "Refunded"],
        paymentStatus: ["All", "Paid", "Pending", "Refunded"],
      };
    case "customers":
      return { status: ["All", "Active", "Blocked"] };
    case "users":
      return { role: ["All", "Admin", "Super Admin"], status: ["All", "Active", "Invited"] };
    case "coupons":
      return { status: ["All", "Active", "Inactive"], type: ["All", "Percentage", "Flat"] };
    case "reviews":
      return { status: ["All", "Approved", "Pending", "Rejected"], rating: ["All", 5, 4, 3] };
    case "shipping":
      return { status: ["All", "Active", "Inactive"], zone: uniqueValues("zone") };
    case "inventory":
      return { stock: ["All", "Low", "Out"] };
    case "payments":
      return { status: ["All", "Success", "Refunded", "Failed"], method: uniqueValues("method") };
    case "notifications":
      return { type: ["All", ...new Set(rows.map((row) => row.type).filter(Boolean))] };
    default:
      return {};
  }
};

const getDashboardTiles = (metrics) => [
  { title: "Total Revenue", value: formatCurrency(metrics.revenue), note: "Gross sales across the active catalog", trend: "+18.2% vs last month" },
  { title: "Today’s Revenue", value: formatCurrency(metrics.todaysRevenue), note: "Captured during the current day", trend: "+6.8% this morning" },
  { title: "Orders", value: metrics.orders, note: "All order records in the pipeline", trend: `${metrics.pendingOrders} pending` },
  { title: "Customers", value: metrics.customers, note: "Registered buyers and repeat shoppers", trend: `${metrics.recentCustomers.length} recent` },
  { title: "Products", value: metrics.products, note: "Visible catalog items", trend: `${metrics.lowStockProducts} low stock` },
  { title: "Coupons", value: metrics.coupons, note: "Promo codes available for checkout", trend: `${metrics.reviews} reviews` },
];

const fieldLabel = (name) => String(name || "")
  .replace(/([a-z])([A-Z])/g, "$1 $2")
  .replace(/_/g, " ")
  .replace(/\b\w/g, (match) => match.toUpperCase());

const AdminModulePage = ({ moduleKey }) => {
  const moduleConfig = adminModules[moduleKey];
  const adminData = useAdminData();
  const collection = moduleConfig.collectionKey ? adminData[moduleConfig.collectionKey] ?? [] : [];
  const { metrics, createItem, updateItem, deleteItem, bulkDelete, bulkUpdate, duplicateProduct, setSettings, markNotificationRead, settings } = adminData;
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(8);
  const [selectedIds, setSelectedIds] = useState([]);
  const [filters, setFilters] = useState(() => Object.fromEntries(Object.keys(getFilterOptions(moduleKey, collection)).map((key) => [key, "All"])));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [draft, setDraft] = useState(buildEmptyDraft(moduleConfig));

  const rows = useMemo(() => {
    const searchKeys = moduleConfig.searchKeys || [];

    return collection.filter((item) => {
      const searchHit = !search || getSearchValue(item, searchKeys).includes(search.toLowerCase());
      const filterHit = Object.entries(filters).every(([filterName, filterValue]) => matchesFilter(item, filterName, filterValue));
      return searchHit && filterHit;
    });
  }, [collection, filters, moduleConfig.searchKeys, moduleKey, search]);

  const pagedRows = useMemo(() => rows.slice((page - 1) * pageSize, page * pageSize), [page, pageSize, rows]);
  const filterOptions = getFilterOptions(moduleKey, collection);
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));

  const openCreate = () => {
    setEditingItem(null);
    setDraft(buildEmptyDraft(moduleConfig));
    setDrawerOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setDraft({
      ...buildEmptyDraft(moduleConfig),
      ...item,
      tags: Array.isArray(item.tags) ? item.tags.join(", ") : item.tags || "",
      permissions: Array.isArray(item.permissions) ? item.permissions.join(", ") : item.permissions || "",
    });
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setEditingItem(null);
  };

  const handleFieldChange = (name, value) => {
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (moduleConfig.readOnly || moduleConfig.workflow || moduleConfig.mode === "search") {
      return;
    }

    const payload = {
      ...draft,
      price: draft.price === "" ? 0 : Number(draft.price),
      salePrice: draft.salePrice === "" ? 0 : Number(draft.salePrice),
      stock: draft.stock === "" ? 0 : Number(draft.stock),
      sortOrder: draft.sortOrder === "" ? 0 : Number(draft.sortOrder),
      value: draft.value === "" ? 0 : Number(draft.value),
      minimumOrder: draft.minimumOrder === "" ? 0 : Number(draft.minimumOrder),
      maximumDiscount: draft.maximumDiscount === "" ? 0 : Number(draft.maximumDiscount),
      usageLimit: draft.usageLimit === "" ? 0 : Number(draft.usageLimit),
      perUserLimit: draft.perUserLimit === "" ? 0 : Number(draft.perUserLimit),
      charge: draft.charge === "" ? 0 : Number(draft.charge),
      permissions: typeof draft.permissions === "string" ? draft.permissions.split(",").map((item) => item.trim()).filter(Boolean) : draft.permissions,
      tags: typeof draft.tags === "string" ? draft.tags.split(",").map((item) => item.trim()).filter(Boolean) : draft.tags,
      featured: Boolean(draft.featured),
      trending: Boolean(draft.trending),
      bestSeller: Boolean(draft.bestSeller),
      inventoryTracking: Boolean(draft.inventoryTracking),
      read: Boolean(draft.read),
      reply: draft.reply || "",
    };

    if (editingItem) {
      updateItem(moduleConfig.collectionKey, { ...editingItem, ...payload });
      toast.success(`${moduleConfig.title} updated.`);
    } else {
      createItem(moduleConfig.collectionKey, payload);
      toast.success(`${moduleConfig.title} created.`);
    }

    closeDrawer();
  };

  const handleDelete = (id) => {
    if (!window.confirm(`Delete this ${moduleKey.slice(0, -1)}?`)) {
      return;
    }

    deleteItem(moduleConfig.collectionKey, id);
    toast.success("Item deleted.");
  };

  const handleDuplicate = (id) => {
    if (moduleKey === "products") {
      duplicateProduct(id);
      toast.success("Product duplicated.");
    }
  };

  const handleBulkAction = (action) => {
    if (!selectedIds.length) {
      toast.error("Select at least one item first.");
      return;
    }

    if (action === "delete") {
      bulkDelete(moduleConfig.collectionKey, selectedIds);
      setSelectedIds([]);
      toast.success("Selected items deleted.");
      return;
    }

    if (action.startsWith("status:")) {
      const status = action.split(":")[1];
      bulkUpdate(moduleConfig.collectionKey, selectedIds, { status });
      setSelectedIds([]);
      toast.success(`Selected items marked as ${status}.`);
    }
  };

  const renderRowActions = (row) => {
    const commonActions = [
      <button key="edit" type="button" onClick={() => openEdit(row)} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
        <FaEdit /> Edit
      </button>,
      <button key="delete" type="button" onClick={() => handleDelete(row.id)} className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50">
        <FaTrash /> Delete
      </button>,
    ];

    if (moduleKey === "products") {
      commonActions.splice(1, 0, <button key="duplicate" type="button" onClick={() => handleDuplicate(row.id)} className="inline-flex items-center gap-2 rounded-full border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50"><FaCopy /> Duplicate</button>);
    }

    if (moduleKey === "orders") {
      return (
        <div className="flex flex-wrap gap-2">
          {[
            "Confirmed",
            "Packed",
            "Shipped",
            "Delivered",
            "Cancelled",
            "Refunded",
          ].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                updateItem(moduleConfig.collectionKey, { ...row, status });
                toast.success(`Order moved to ${status}.`);
              }}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              {status}
            </button>
          ))}
        </div>
      );
    }

    if (moduleKey === "customers") {
      return (
        <div className="flex gap-2">
          <button type="button" onClick={() => updateItem(moduleConfig.collectionKey, { ...row, status: row.status === "Blocked" ? "Active" : "Blocked", blocked: row.status !== "Blocked" })} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
            {row.status === "Blocked" ? "Unblock" : "Block"}
          </button>
          {commonActions}
        </div>
      );
    }

    if (moduleKey === "reviews") {
      return (
        <div className="flex flex-wrap gap-2">
          {[
            "Approved",
            "Rejected",
          ].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => {
                updateItem(moduleConfig.collectionKey, { ...row, status });
                toast.success(`Review ${status.toLowerCase()}.`);
              }}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              {status}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              const reply = window.prompt("Reply to this review", row.reply || "Thank you for your feedback.");
              if (reply === null) {
                return;
              }

              updateItem(moduleConfig.collectionKey, { ...row, reply, status: "Approved" });
              toast.success("Reply saved.");
            }}
            className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Reply
          </button>
        </div>
      );
    }

    if (moduleKey === "notifications") {
      return (
        <button type="button" onClick={() => markNotificationRead(row.id)} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
          Mark Read
        </button>
      );
    }

    return <div className="flex flex-wrap gap-2">{commonActions}</div>;
  };

  const renderField = (field) => {
    const value = draft[field.name] ?? "";

    if (field.type === "textarea") {
      return (
        <textarea
          value={value}
          onChange={(event) => handleFieldChange(field.name, event.target.value)}
          rows={4}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
        />
      );
    }

    if (field.type === "select") {
      return (
        <select
          value={value}
          onChange={(event) => handleFieldChange(field.name, event.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
        >
          {(field.options || []).map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      );
    }

    if (field.type === "checkbox") {
      return (
        <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
          <input type="checkbox" checked={Boolean(value)} onChange={(event) => handleFieldChange(field.name, event.target.checked)} />
          {field.label}
        </label>
      );
    }

    return (
      <input
        type={field.type || "text"}
        step={field.step}
        value={value}
        onChange={(event) => handleFieldChange(field.name, event.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
      />
    );
  };

  if (moduleConfig.mode === "dashboard") {
    return (
      <div className="space-y-6">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
          {getDashboardTiles(metrics).map((card) => (
            <AdminStatCard key={card.title} title={card.title} value={card.value} note={card.note} trend={card.trend} icon={<FaCheck />} />
          ))}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <AdminBarChart title="Monthly Sales" subtitle="Revenue trend across the last twelve months" data={metrics.monthlySales.map((value, index) => ({ label: String(index + 1), value }))} />
          <AdminMiniSparkline title="Weekly Sales" data={metrics.weeklySales} />
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-[28px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Recent Orders</h3>
                <p className="text-sm text-slate-500">Latest activity from the order pipeline</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{metrics.pendingOrders} pending</span>
            </div>
            <div className="mt-4 space-y-3">
              {metrics.recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
                  <div>
                    <div className="font-semibold text-slate-900">{order.id}</div>
                    <div className="text-slate-500">{order.customerName}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-slate-900">{formatCurrency(order.total)}</div>
                    <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${adminStatusTone[order.status] || adminStatusTone.Pending}`}>{order.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Top Products</h3>
                <p className="text-sm text-slate-500">Best sellers and strongest performers</p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {metrics.topProducts.slice(0, 5).map((product) => (
                <div key={product.id} className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm">
                  <div>
                    <div className="font-semibold text-slate-900">{product.name}</div>
                    <div className="text-slate-500">{product.brand}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-slate-900">{formatCurrency(product.price)}</div>
                    <div className="text-xs text-slate-500">{product.reviews} reviews</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (moduleConfig.mode === "reports") {
    return (
      <div className="space-y-6">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Sales Report", formatCurrency(metrics.revenue)],
            ["Revenue Report", formatCurrency(metrics.todaysRevenue)],
            ["Orders Report", metrics.orders],
            ["Customer Report", metrics.customers],
          ].map(([title, value]) => (
            <AdminStatCard key={title} title={title} value={value} note="Export ready summary" icon={<FaCheck />} />
          ))}
        </section>
        <div className="grid gap-6 xl:grid-cols-2">
          <AdminBarChart title="Sales by Category" subtitle="Sales contribution by product line" data={metrics.salesByCategory} />
          <div className="rounded-[28px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
            <h3 className="text-lg font-bold text-slate-900">Export Center</h3>
            <p className="mt-1 text-sm text-slate-500">Download PDF or Excel summaries for sales, inventory, products, and tax.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                "Sales PDF",
                "Revenue PDF",
                "Orders Excel",
                "Customer CSV",
                "Inventory Excel",
                "Product PDF",
                "Tax Report",
              ].map((label) => (
                <button key={label} type="button" className="rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (moduleConfig.mode === "settings") {
    return (
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-2">
          {Object.entries(settings).map(([section, sectionValues]) => (
            <section key={section} className="rounded-[28px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{fieldLabel(section)}</h3>
                  <p className="text-sm text-slate-500">Manage {section} settings</p>
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {Object.entries(sectionValues).map(([settingKey, settingValue]) => (
                  <label key={settingKey} className="space-y-2 text-sm font-semibold text-slate-700">
                    <span>{fieldLabel(settingKey)}</span>
                    <input
                      type="text"
                      value={String(settingValue)}
                      onChange={(event) => setSettings(section, { [settingKey]: event.target.value })}
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
                    />
                  </label>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    );
  }

  if (moduleConfig.mode === "search") {
    return (
      <div className="space-y-6">
        <div className="rounded-[28px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
          <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500">
            <FaSearch className="text-emerald-700" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products, orders, customers, categories, brands" className="w-full bg-transparent outline-none" />
          </label>
          <p className="mt-3 text-sm text-slate-500">Use the module search to jump into any collection, then open the matching section in the sidebar.</p>
        </div>
        <div className="rounded-[28px] border border-dashed border-emerald-200 bg-emerald-50/60 p-8 text-center text-sm text-slate-600">
          Search results dashboard is wired into the individual module pages. Use the sidebar to continue into a specific collection.
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {adminModuleList.filter((item) => item.mode !== "search").slice(0, 4).map((item) => (
            <button key={item.key} type="button" className="rounded-[24px] border border-emerald-100 bg-white p-5 text-left shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
              <div className="text-sm font-semibold text-emerald-700">{item.title}</div>
              <div className="mt-2 text-sm text-slate-500">{item.description}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const canEdit = !moduleConfig.readOnly && !moduleConfig.workflow;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Items", rows.length],
          ["Visible", pagedRows.length],
          ["Selected", selectedIds.length],
          ["Pages", totalPages],
        ].map(([title, value]) => (
          <AdminStatCard key={title} title={title} value={value} note={moduleConfig.description} icon={<FaCheck />} />
        ))}
      </section>

      <section className="rounded-[28px] border border-emerald-100 bg-white p-5 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900">{moduleConfig.title}</h2>
            <p className="mt-2 text-sm text-slate-500">{moduleConfig.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-500">
              <FaSearch className="text-emerald-700" />
              <input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search" className="bg-transparent outline-none" />
            </label>
            {canEdit ? (
              <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800">
                <FaPlus /> Add Item
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {Object.entries(filterOptions).map(([filterName, options]) => (
            <select
              key={filterName}
              value={filters[filterName] || "All"}
              onChange={(event) => {
                setFilters((current) => ({ ...current, [filterName]: event.target.value }));
                setPage(1);
              }}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
            >
              {options.map((option) => (
                <option key={String(option)} value={option}>{String(option)}</option>
              ))}
            </select>
          ))}

          {moduleConfig.bulkActions?.length ? (
            <div className="flex flex-wrap gap-2">
              {moduleConfig.bulkActions.map((action) => (
                <button key={action} type="button" onClick={() => handleBulkAction(action)} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  {action === "delete" ? "Bulk Delete" : action.replace("status:", "Set ")}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {moduleConfig.inventoryView ? (
        <section className="grid gap-4 md:grid-cols-3">
          <AdminStatCard title="Low Stock Products" value={collection.filter((item) => Number(item.stock) <= 30).length} note="Products that need replenishment" icon={<FaCheck />} />
          <AdminStatCard title="Out of Stock" value={collection.filter((item) => Number(item.stock) <= 0).length} note="Products unavailable for purchase" icon={<FaCheck />} />
          <AdminStatCard title="Inventory Logs" value={metrics.outOfStock + metrics.lowStockProducts} note="Operational stock movement" icon={<FaCheck />} />
        </section>
      ) : null}

      <AdminTable
        columns={moduleConfig.columns.map((column) => ({
          ...column,
          render: (row) => {
            if (column.key === "price" || column.key === "total" || column.key === "amount" || column.key === "charge" || column.key === "purchasePrice" || column.key === "sellingPrice") {
              return formatCurrency(row[column.key]);
            }

            if (column.key === "status" || column.key === "paymentStatus" || column.key === "read") {
              const value = column.key === "read" ? (row.read ? "Read" : "Unread") : row[column.key];
              return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${adminStatusTone[value] || adminStatusTone.Active}`}>{String(value)}</span>;
            }

            return typeof column.render === "function" ? column.render(row) : row[column.key];
          },
        }))}
        rows={pagedRows}
        rowKey={moduleConfig.rowKey}
        selectedIds={selectedIds}
        onToggleSelect={(id, checked) => {
          setSelectedIds((current) => checked ? [...current, String(id)] : current.filter((item) => String(item) !== String(id)));
        }}
        onToggleSelectAll={(checked) => setSelectedIds(checked ? pagedRows.map((row) => String(row[moduleConfig.rowKey])) : [])}
        actions={(row) => renderRowActions(row)}
        emptyMessage={`No ${moduleConfig.title.toLowerCase()} found.`}
      />

      <div className="flex items-center justify-between gap-3 rounded-[24px] border border-emerald-100 bg-white px-5 py-4 shadow-[0_14px_40px_rgba(16,185,129,0.06)]">
        <div className="text-sm text-slate-600">
          Showing {Math.min(rows.length, (page - 1) * pageSize + 1)}-{Math.min(rows.length, page * pageSize)} of {rows.length}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" disabled={page === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">
            Previous
          </button>
          <button type="button" disabled={page === totalPages} onClick={() => setPage((current) => Math.min(totalPages, current + 1))} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-40">
            Next
          </button>
        </div>
      </div>

      {drawerOpen && canEdit ? (
        <div className="fixed inset-0 z-[80] flex justify-end bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="h-full w-full max-w-2xl overflow-y-auto rounded-[32px] bg-white p-6 shadow-[0_20px_80px_rgba(15,23,42,0.25)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">{editingItem ? "Edit item" : "Create item"}</div>
                <h3 className="mt-2 text-2xl font-black text-slate-900">{moduleConfig.title}</h3>
              </div>
              <button type="button" onClick={closeDrawer} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700">Close</button>
            </div>

            <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
              {moduleConfig.formFields.map((field) => (
                <label key={field.name} className={field.type === "checkbox" ? "md:col-span-2" : "space-y-2"}>
                  {field.type !== "checkbox" ? <span className="text-sm font-semibold text-slate-700">{field.label}</span> : null}
                  {renderField(field)}
                </label>
              ))}

              {moduleConfig.formFields.length === 0 ? (
                <div className="md:col-span-2 rounded-[24px] border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500">
                  This section is read only.
                </div>
              ) : null}

              <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={closeDrawer} className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">
                  Cancel
                </button>
                <button type="submit" className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default AdminModulePage;
