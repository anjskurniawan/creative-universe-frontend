import { Image } from "@react-spectrum/s2/Image";
import { LinkButton } from "@react-spectrum/s2/LinkButton";
import OpenIn from "@react-spectrum/s2/icons/OpenIn";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import type { ProjectPreview } from "./notifications.types";

export default function NotificationPreview({project, isPreview, isCompact = false, referenceImages, referenceTitle}: {
  project: ProjectPreview;
  isPreview: boolean;
  isCompact?: boolean;
  referenceImages?: string[];
  referenceTitle?: string;
}) {
  if (isCompact) {
    const images = (referenceImages ?? project.images).slice(0, 4);
    const title = referenceTitle ?? project.title;
    return (
      <div className="notification-project-preview">
        <div className="notification-project-images">
          {images.map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={`Project preview ${index + 1}`}
              onError={event => {
                const fallback = project.images[index];
                if (fallback && event.currentTarget.getAttribute("src") !== fallback) {
                  event.currentTarget.src = fallback;
                }
              }} />
          ))}
        </div>
        <div className="notification-project-footer">
          <span className="notification-project-title">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a5 5 0 0 0-5 5v2a5 5 0 0 0 3 4.6v1.1C5.8 15.3 2 18 2 21v1h20v-1c0-3-3.8-5.7-8-6.3v-1.1A5 5 0 0 0 17 9V7a5 5 0 0 0-5-5Z" />
            </svg>
            {title}
          </span>
          <a href={project.href ?? "#"} aria-label={`Open ${title}`}
            onClick={event => {if (!project.href) event.preventDefault();}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M13 3h8v8M21 3l-10 10M10 3H3v18h18v-7" />
            </svg>
          </a>
        </div>
      </div>
    );
  }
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
