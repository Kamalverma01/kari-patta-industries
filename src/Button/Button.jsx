const Button = ({
  children,
  variant = "primary",
}) => {
  const base =
    "rounded-full px-16 py-8 font-semibold transition-all duration-300";

  const styles = {
    primary:
      "bg-green-700 text-white hover:bg-green-800 hover:-translate-y-1 hover:shadow-xl",

    outline:
      "border border-green-700 text-green-700 hover:bg-green-700 hover:text-white",
  };

  return (
    <button className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
};

export default Button;