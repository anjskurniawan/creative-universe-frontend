import { Image } from "@react-spectrum/s2/Image";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import OpenIn from "@react-spectrum/s2/icons/OpenIn";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ProjectPreview } from "./notifications.types";

export default function NotificationPreview({project, isPreview}: {project: ProjectPreview; isPreview: boolean}) {
  return (
    <div className={style({backgroundColor: "layer-2", borderRadius: "default", padding: 8, display: "flex", flexDirection: "column", gap: 8})}>
      <div className={style({display: "flex", gap: 8})}>
        {project.images.map((src, index) => (
          <div key={src} className={style({flexGrow: 1, flexBasis: 0, minWidth: 0})}>
            <Image src={src} alt={`Project preview ${index + 1}`} width={160} height={160}
              styles={style({width: "full", borderRadius: "default"})} />
          </div>
        ))}
      </div>
      <div className={style({display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8})}>
        <span className={isPreview ? style({font: "title-xs"}) : style({font: "title-sm"})}>{project.title}</span>
        {project.href ? (
          <LinkButton size="S" variant="secondary" href={project.href} aria-label={`Open ${project.title}`}>
            <OpenIn />
          </LinkButton>
        ) : (
          <span className={isPreview
            ? style({font: "detail-sm", color: "gray-700"})
            : style({font: "detail", color: "gray-700"})}>Preview only</span>
        )}
      </div>
    </div>
  );
}
