import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import styles from "./RollLink.module.css";

type Props = Omit<ComponentProps<typeof Link>, "href" | "children"> & {
  href: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  className?: string;
  style?: CSSProperties & Record<`--${string}`, string | number>;
};

export default function RollLink({
  href,
  children,
  className = "",
  ...props
}: Props) {
  return (
    <Link href={href} className={`${styles.link} ${className}`} {...props}>
      <span className={styles.cube}>
        <span className={styles.front}>{children}</span>
        <span className={styles.bottom} aria-hidden="true">
          {children}
        </span>
      </span>
    </Link>
  );
}
