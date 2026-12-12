import { useId, type ReactNode } from "react";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./SettingsSection.module.css";

const headingStyle = style({ font: "heading", color: "neutral" });
const descriptionStyle = style({ font: "body", color: "neutral" });

export interface SettingsSectionProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export function SettingsSection({ title, description, action, children }: SettingsSectionProps) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className={css.section}>
      <div>
        <h2 id={headingId} className={headingStyle}>{title}</h2>
        {(description != null || action != null) && <div className={css.intro}>
          {description != null && <p className={descriptionStyle}>{description}</p>}
          {action != null && <div className={css.action}>{action}</div>}
        </div>}
      </div>
      {children}
    </section>
  );
}
