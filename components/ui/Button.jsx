import LandingLink from "@/components/layout/LandingLink";
import styles from "./Button.module.css";

export default function Button({
  href,
  children,
  variant = "dark",
  uppercase = false,
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}) {
  const classes = [
    styles.button,
    "maskBtn",
    styles[variant],
    uppercase ? styles.uppercase : "",
    loading ? styles.loading : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      <span className={styles.label}>{children}</span>
    </>
  );

  if (href) {
    return (
      <LandingLink href={href} className={classes} {...rest}>
        {content}
      </LandingLink>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}
