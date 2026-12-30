import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "inverse" | "text";

const base =
  "group/button inline-flex items-center gap-2 font-label text-label uppercase transition-[color,background-color,border-color,scale] duration-300 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  // Navy fill (Varsity's lime "Contact" button, in our palette)
  primary:
    "rounded-xs bg-navy px-5 py-3.5 text-paper hover:bg-gold hover:text-ink",
  // 1px outline in the current text colour; works on light and dark tones
  secondary:
    "rounded-xs border border-current px-5 py-3.5 hover:bg-ink hover:text-paper hover:border-ink",
  // For dark backgrounds and photos
  inverse: "rounded-xs bg-paper px-5 py-3.5 text-ink hover:bg-sand",
  // Uppercase label + arrow, no box
  text: "link-underline py-1",
};

type CommonProps = {
  variant?: Variant;
  /** Trailing icon. Text links default to ↗. */
  icon?: IconName | null;
  children: ReactNode;
  className?: string;
};

function Content({
  children,
  icon,
}: {
  children: ReactNode;
  icon?: IconName | null;
}) {
  return (
    <>
      <span>{children}</span>
      {icon && (
        <Icon
          name={icon}
          className="size-3.5 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 rtl:-scale-x-100"
        />
      )}
    </>
  );
}

type ButtonAsLink = CommonProps & {
  href: string;
  /** Opens in a new tab with rel="noopener". Auto for http(s) links. */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">;

type ButtonAsButton = CommonProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", className, children } = props;
  const icon =
    props.icon === undefined
      ? variant === "text"
        ? "arrow-up-right"
        : null
      : props.icon;
  const classes = cn(base, variants[variant], className);

  if (props.href !== undefined) {
    const {
      href,
      external,
      variant: _v,
      icon: _i,
      className: _c,
      children: _ch,
      ...rest
    } = props;
    const isExternal = external ?? /^https?:\/\//.test(href);
    if (isExternal || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={classes}
          {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
          {...rest}
        >
          <Content icon={icon}>{children}</Content>
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        <Content icon={icon}>{children}</Content>
      </Link>
    );
  }

  const {
    variant: _v,
    icon: _i,
    className: _c,
    children: _ch,
    type = "button",
    ...rest
  } = props;
  return (
    <button type={type} className={classes} {...rest}>
      <Content icon={icon}>{children}</Content>
    </button>
  );
}
