const Badge = ({ children }) => {
  return (
    <span className="inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-green-700">
      {children}
    </span>
  );
};

export default Badge;