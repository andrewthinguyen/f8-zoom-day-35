import clsx from "clsx";
import PropTypes from "prop-types";
import styles from "./Button.module.css";

function Button({
  primary = false,
  rounded = false,
  bordered = false,
  disabled = false,
  loading = false,
  children,
  href,
  size = "medium",
  className,
  onClick,
  ...passProps
}) {
  let Component = href ? "a" : "button";
  let isBlocked = disabled || loading;
  const handleClick = (e) => {
    if (isBlocked) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (typeof onClick === "function") {
      onClick(e);
    }
  };
  return (
    <Component
      {...passProps}
      href={href}
      onClick={handleClick}
      className={clsx(styles.wrapper, className, [styles[size]], {
        [styles.primary]: primary,
        [styles.rounded]: rounded,
        [styles.bordered]: bordered,
        [styles.disabled]: disabled,
        [styles.loading]: loading,
      })}
    >
      <span className={styles.inner} aria-hidden={loading ? "true" : "false"}>
        {children}
      </span>
      {loading && <span className={styles.spinner} />}
    </Component>
  );
}

Button.propTypes = {
  children: PropTypes.string.isRequired,
  primary: PropTypes.bool,
  rounded: PropTypes.bool,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  bordered: PropTypes.bool,
  href: PropTypes.string,
  size: PropTypes.string,
  className: PropTypes.string,
  onClick: PropTypes.func,
};

export default Button;
