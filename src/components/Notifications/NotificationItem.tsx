import { memo, useId, useState } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Image } from "@react-spectrum/s2/Image";
import ChevronDown from "@react-spectrum/s2/icons/ChevronDown";
import ChevronUp from "@react-spectrum/s2/icons/ChevronUp";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import ListItemAvatar from "@/components/ListItemAvatar";
import NotificationActions from "./NotificationActions";
import NotificationPreview from "./NotificationPreview";
import type { Notification } from "./notifications.types";
import "./NotificationItem.css";

interface NotificationItemProps {
  item: Notification;
  useReferenceAssets: boolean;
  isCompact: boolean;
  onToggleRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const rowStyle = style({
  paddingY: 12,
});

function NotificationItem({item, useReferenceAssets, isCompact, onToggleRead, onDismiss}: NotificationItemProps) {
  const project = item.project;
  const isExpandable = project !== undefined;
  const notificationType = isExpandable ? "expandable" : "standard";
  const [expanded, setExpanded] = useState(false);
  const isExpanded = isExpandable && expanded;
  const previewId = useId();
  const containerId = `notificationContainer_${item.id}_${previewId}`;
  const actionSize = isCompact ? "S" : "M";
  const readStatus = item.isRead ? "Read" : "Unread";
  const stateStyle = item.isRead
    ? style({ backgroundColor: { default: "transparent", ":hover": "gray-100" } })
    : style({ backgroundColor: { default: "accent-subtle", ":hover": "accent-200" } });
  const unreadEmphasis = item.isRead ? undefined : style({ fontWeight: "bold" });
  const reference = isCompact && useReferenceAssets ? item.mobileReference : undefined;
  const displayName = reference?.name ?? item.name;
  const displayMessage = reference?.message ?? item.message;
  // In compact rows, expandable notifications always use project artwork.
  // The stack and expanded preview share one image selection, including fallbacks.
  const stackImages = isCompact && project
    ? (reference?.stackImages?.length ? reference.stackImages : project.images.length ? project.images : [item.image]).slice(0, 4)
    : [];
  const usesStack = isCompact && isExpandable;
  const usesBitmapAvatar = isCompact && !usesStack && (Boolean(reference) || item.imageType === "avatar");
  const image = item.imageType === "avatar" ? (
    <Avatar src={item.image} size={40} alt="" />
  ) : (
    <Image src={item.image} alt="" width={160} height={160}
      styles={style({width: 40, borderRadius: "default"})} />
  );
  const stack = usesStack ? stackImages.map((src, index) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={index} className={`stack-comment-icon stack-comment-icon-${index} total-comment-icons-n`}
      src={src} alt="" aria-hidden="true" width={36} height={36}
      onError={event => {
        const fallback = project?.images[index] ?? item.image;
        if (event.currentTarget.getAttribute("src") !== fallback) {
          event.currentTarget.src = fallback;
        }
      }} />
  )) : null;
  const stackAvatar = usesStack && reference ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="avatar-icon avatar-icon-on-comment-icon" src={reference.avatar}
      alt="" aria-hidden="true" width={16} height={16}
      onError={event => {event.currentTarget.hidden = true;}} />
  ) : null;
  const stackServiceIcon = usesStack && reference?.serviceIcon ? (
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
        {isCompact ? (
          <ListItemAvatar as="div"
            src={usesBitmapAvatar ? reference?.avatar ?? item.image : undefined}
            fallbackSrc={item.image}>
            {usesStack ? stack : usesBitmapAvatar ? null : image}
            {stackAvatar}
            {stackServiceIcon}
            {reference?.serviceIcon && !usesStack && (
              <Image src={reference.serviceIcon} alt="" width={16} height={16}
                UNSAFE_className="service-icon " />
            )}
          </ListItemAvatar>
        ) : (
          <div className={style({width: 40, flexShrink: 0})}>{image}</div>
        )}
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
              <p className={style({font: {default: "ui-xs", md: "ui-sm"}, margin: 0})}>
                <span className={unreadEmphasis}>{item.name}</span>{" "}{item.message}
              </p>
              <p className={style({font: "detail-sm", margin: 0})}>{item.time}</p>
            </>
          )}
          {!isCompact && <span role="status" className="sr-only">{displayName}: {readStatus}</span>}
        </div>
        <div className={isCompact ? "morediv" : style({display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0})}>
          {isCompact ? <div role="none"><div>{actions}</div></div> : actions}
          {isExpandable && (
            <ActionButton size={actionSize} isQuiet UNSAFE_className={isCompact ? `${isExpanded ? "chevron-box-open " : ""}chevron-box chevronbutton ` : undefined} aria-expanded={isExpanded} aria-controls={previewId}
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
      {project && (isCompact ? (
        <NotificationPreview id={previewId} project={project} isCompact
          hidden={!isExpanded}
          referenceImages={stackImages} referenceTitle={reference?.projectTitle} />
      ) : (
        <div id={previewId} hidden={!isExpanded}>
          {isExpanded && (
            <div className={style({marginTop: 12})}>
              <NotificationPreview project={project} />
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
      className={isCompact ? "notification-container" : `notification-standard-row ${rowStyle} ${stateStyle}`}
      data-notification-type={isCompact ? notificationType : undefined}
      data-read={isCompact ? item.isRead : undefined}
      data-expanded={isCompact ? isExpanded : undefined}
      tabIndex={isCompact ? 0 : undefined}
      aria-label={isCompact ? `${displayName} ${displayMessage} ${item.time}, ${readStatus}` : undefined}
    >
      {isCompact ? <div className={isExpandable ? "multiple-icons-timeline multiple-icons-timeline-on-mobile" : "notification-timeline"}>{content}</div> : content}
    </ItemContainer>
  );
}

export default memo(NotificationItem);
