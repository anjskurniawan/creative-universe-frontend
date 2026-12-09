import { useId, useState, useSyncExternalStore } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Image } from "@react-spectrum/s2/Image";
import ChevronDown from "@react-spectrum/s2/icons/ChevronDown";
import ChevronUp from "@react-spectrum/s2/icons/ChevronUp";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import NotificationActions from "./NotificationActions";
import NotificationPreview from "./NotificationPreview";
import type { Notification } from "./notifications.types";
import "./NotificationItem.css";

interface NotificationItemProps {
  item: Notification;
  isPreview: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const rowStyle = style({
  paddingX: 16, paddingY: 12,
});

const mobileQuery = "(width < 768px)";

function subscribeMobile(listener: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function getMobileSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

function getServerSnapshot() {
  return false;
}

export default function NotificationItem({item, isPreview, onToggleRead, onDismiss}: NotificationItemProps) {
  const [isExpanded, setExpanded] = useState(false);
  const previewId = useId();
  const containerId = `notificationContainer_${item.id}_${previewId}`;
  const isMobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const isCompact = isPreview && isMobile;
  const actionSize = isCompact ? "S" : "M";
  const readStatus = item.isRead ? "Read" : "Unread";
  const stateStyle = !isPreview
    ? style({ backgroundColor: { default: "transparent", ":hover": "gray-75" } })
    : item.isRead
      ? style({ backgroundColor: { default: "transparent", ":hover": "gray-100" } })
      : style({ backgroundColor: { default: "accent-subtle", ":hover": "accent-200" } });
  const unreadEmphasis = item.isRead && isPreview ? undefined : style({ fontWeight: "bold" });
  const reference = isCompact ? item.mobileReference : undefined;
  const displayName = reference?.name ?? item.name;
  const displayMessage = reference?.message ?? item.message;
  const stackImages = isCompact && item.project
    ? (reference?.stackImages ?? item.project.images).slice(0, 4)
    : [];
  const hasStack = stackImages.length > 0;
  const image = isCompact && !hasStack && (reference || item.imageType === "avatar") ? (
    // Reference comparison uses a fixed-size bitmap with the class on the img itself.
    // eslint-disable-next-line @next/next/no-img-element
    <img className="avatar-icon" src={reference?.avatar ?? item.image} alt="" width={40} height={40}
      onError={event => {
        if (event.currentTarget.getAttribute("src") !== item.image) {
          event.currentTarget.src = item.image;
        }
      }} />
  ) : item.imageType === "avatar" ? (
    <Avatar src={item.image} size={40} alt="" />
  ) : (
    <Image src={item.image} alt="" width={160} height={160}
      styles={style({width: 40, borderRadius: "default"})} />
  );
  const stack = hasStack ? stackImages.map((src, index) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={index} className={`stack-comment-icon stack-comment-icon-${index} total-comment-icons-n`}
      src={src} alt="" aria-hidden="true" width={36} height={36}
      onError={event => {
        const fallback = item.project?.images[index] ?? item.image;
        if (event.currentTarget.getAttribute("src") !== fallback) {
          event.currentTarget.src = fallback;
        }
      }} />
  )) : null;
  const stackAvatar = hasStack && reference ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="avatar-icon avatar-icon-on-comment-icon" src={reference.avatar}
      alt="" aria-hidden="true" width={16} height={16}
      onError={event => {event.currentTarget.hidden = true;}} />
  ) : null;
  const stackServiceIcon = hasStack && reference?.serviceIcon ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="service-icon service-icon-on-comment-icon" src={reference.serviceIcon}
      alt="" aria-hidden="true" width={16} height={16}
      onError={event => {event.currentTarget.hidden = true;}} />
  ) : null;
  const actions = (
    <NotificationActions name={displayName} isRead={item.isRead} size={actionSize} isCompact={isCompact}
      onToggleRead={() => onToggleRead(item.id)} onDismiss={() => onDismiss(item.id)} />
  );

  const content = (
    <>
      <div className={isCompact
        ? "notification-header-box"
        : style({display: "flex", alignItems: "start", gap: 12})}>
        <div className={isCompact ? "avatar" : style({width: 40, flexShrink: 0})}>
          {isCompact ? (
            <div className="image-container">
              {hasStack ? stack : image}
              {stackAvatar}
              {stackServiceIcon}
              {reference?.serviceIcon && !hasStack && (
                <Image src={reference.serviceIcon} alt="" width={16} height={16}
                  UNSAFE_className="service-icon " />
              )}
            </div>
          ) : image}
        </div>
        <div className={isCompact
          ? "notification-body"
          : style({flexGrow: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4})}>
          {isCompact ? (
            <>
              <div className="content" id={`content_${containerId}`}>
                <div><a href="#" onClick={event => event.preventDefault()}>{displayName}</a>{" "}{displayMessage}</div>
              </div>
              <div className="time-string"><span>{item.time}</span></div>
            </>
          ) : (
            <>
              <p className={isPreview
                ? style({font: {default: "ui-xs", md: "ui-sm"}, margin: 0})
                : style({font: "ui", margin: 0})}>
                <span className={unreadEmphasis}>{item.name}</span>{" "}{item.message}
              </p>
              {isPreview ? (
                <p className={style({font: "detail-sm", margin: 0})}>{item.time}</p>
              ) : (
                <div className="flex items-center gap-2">
                  <p className={style({font: "ui-xs", color: "neutral-subdued", margin: 0})}>{item.time}</p>
                  {!item.isRead && <span aria-hidden="true" className={style({width: 6, height: 6, flexShrink: 0, borderRadius: "full", backgroundColor: "blue-900"})} />}
                </div>
              )}
            </>
          )}
          {!isCompact && <span role="status" className="sr-only">{displayName}: {readStatus}</span>}
        </div>
        <div className={isCompact ? "morediv" : style({display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0})}>
          {isCompact ? <div role="none"><div>{actions}</div></div> : actions}
          {item.project && (
            <ActionButton size={actionSize} isQuiet UNSAFE_className={isCompact ? `${isExpanded ? "chevron-box-open " : ""}chevron-box chevronbutton ` : undefined} aria-expanded={isExpanded} aria-controls={isCompact ? undefined : previewId}
              aria-label={isExpanded ? "Collapse project preview" : "Expand project preview"}
              onPress={() => setExpanded(value => !value)}>
              {isCompact
                ? (
                  <svg className="spectrum-Icon spectrum-Icon--sizeS rotate-chevron-image" viewBox="0 0 36 36" focusable="false" aria-hidden="true">
                    <path d="M12 18a1.988 1.988 0 0 0 .585 1.409l7.983 7.98a2 2 0 1 0 2.871-2.772l-.049-.049L16.819 18l6.572-6.57a2 2 0 0 0-2.773-2.87l-.049.049-7.983 7.98A1.988 1.988 0 0 0 12 18z" />
                  </svg>
                )
                : (isExpanded ? <ChevronUp /> : <ChevronDown />)}
            </ActionButton>
          )}
        </div>
      </div>
      {item.project && (isCompact ? (
        <NotificationPreview project={item.project} isPreview={isPreview} isCompact
          hidden={!isExpanded}
          referenceImages={reference?.stackImages} referenceTitle={reference?.projectTitle} />
      ) : (
        <div id={previewId} hidden={!isExpanded}>
          {isExpanded && (
            <div className={style({marginTop: 12})}>
              <NotificationPreview project={item.project} isPreview={isPreview} />
            </div>
          )}
        </div>
      ))}
    </>
  );

  const ItemContainer = isCompact ? "div" : "article";

  return (
    <ItemContainer
      id={isCompact ? containerId : undefined}
      role={isCompact ? "article" : undefined}
      className={isCompact ? "notification-container" : `${isPreview ? rowStyle : style({paddingX: 12, paddingY: 12})} ${stateStyle}`}
      data-read={isCompact ? item.isRead : undefined}
      data-expanded={isCompact ? isExpanded : undefined}
      tabIndex={isCompact ? 0 : undefined}
      aria-label={isCompact ? `${displayName} ${displayMessage} ${item.time}, ${readStatus}` : undefined}
    >
      {isCompact ? <div className={item.project ? "multiple-icons-timeline multiple-icons-timeline-on-mobile" : "notification-timeline"}>{content}</div> : content}
    </ItemContainer>
  );
}
