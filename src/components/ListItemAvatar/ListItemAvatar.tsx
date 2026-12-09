import styles from "./ListItemAvatar.module.css";

interface AvatarBaseProps {
  as?: "span" | "div";
  appBadge?: string;
}

export type ListItemAvatarProps = AvatarBaseProps & (
  | {
      variant: "default";
      src: string;
      fallbackSrc?: string;
      shape?: "circle" | "rounded";
      images?: never;
      fallbackImages?: never;
      profileBadge?: never;
    }
  | {
      variant: "stack";
      images: string[];
      fallbackImages?: string[];
      fallbackSrc?: string;
      profileBadge?: string;
      src?: never;
      shape?: never;
    }
);

/** Compact leading artwork with variant-specific badge options. */
export default function ListItemAvatar(props: ListItemAvatarProps) {
  const Container = props.as ?? "span";
  const isStack = props.variant === "stack";

  return (
    <Container className={`avatar ${styles.avatar}`} data-avatar-variant={props.variant}>
      <Container className={`image-container ${styles.imageContainer}`}>
        {props.variant === "stack" ? (
          props.images.slice(0, 4).map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={index} className={`stack-comment-icon stack-comment-icon-${index} ${styles.stackImage}`}
              src={src} alt="" width={36} height={36}
              onError={event => {
                const fallback = props.fallbackImages?.[index] ?? props.fallbackSrc;
                if (fallback && event.currentTarget.getAttribute("src") !== fallback) {
                  event.currentTarget.src = fallback;
                }
              }} />
          ))
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={`avatar-icon ${styles.bitmap} ${props.shape === "rounded" ? styles.rounded : ""}`}
            src={props.src} alt="" width={40} height={40}
            onError={event => {
              if (props.fallbackSrc && event.currentTarget.getAttribute("src") !== props.fallbackSrc) {
                event.currentTarget.src = props.fallbackSrc;
              }
            }} />
        )}
        {props.variant === "stack" && props.profileBadge && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={`avatar-icon-on-comment-icon ${styles.profileBadge}`}
            src={props.profileBadge} alt="" width={16} height={16}
            onError={event => {event.currentTarget.hidden = true;}} />
        )}
        {props.appBadge && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={`service-icon ${styles.appBadge} ${isStack ? styles.stackAppBadge : ""}`}
            src={props.appBadge} alt="" width={16} height={16}
            onError={event => {event.currentTarget.hidden = true;}} />
        )}
      </Container>
    </Container>
  );
}
