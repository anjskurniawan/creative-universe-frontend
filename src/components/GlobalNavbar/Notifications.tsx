"use client";

import { useState } from "react";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { DialogTrigger, Popover } from "@react-spectrum/s2/Popover";
import { Divider } from "@react-spectrum/s2/Divider";
import { Image } from "@react-spectrum/s2/Image";

import { ListView, ListViewItem, Text } from "@react-spectrum/s2/ListView";

import { ActionMenu, MenuItem } from "@react-spectrum/s2/ActionMenu";

import {
  IllustratedMessage,
  Content,
} from "@react-spectrum/s2/IllustratedMessage";

import { style } from "@react-spectrum/s2/style" with { type: "macro" };

import Bell from "@react-spectrum/s2/icons/Bell";
import FolderOpen from "@react-spectrum/s2/illustrations/linear/FolderOpen";

interface NotificationsProps {
  onPress?: () => void;
}

const initialNotifications = [
  {
    id: "1",
    name: "Creative Team",
    message: "assigned you a new task.",
    time: "5 minutes ago",
    image: "https://i.imgur.com/xIe7Wlb.png",
    group: "Today",
  },
  {
    id: "2",
    name: "Design Team",
    message: "updated your project.",
    time: "Yesterday",
    image: "https://i.imgur.com/xIe7Wlb.png",
    group: "Earlier",
  },
  {
    id: "3",
    name: "Workspace Admin",
    message: "invited you to a workspace.",
    time: "4 days ago",
    image: "https://i.imgur.com/xIe7Wlb.png",
    group: "Earlier",
  },
];

export default function Notifications({ onPress }: NotificationsProps) {
  const [notifications, setNotifications] = useState(initialNotifications);

  function dismissNotification(id: string) {
    setNotifications((items) => items.filter((item) => item.id !== id));
  }

  return (
    <DialogTrigger
      onOpenChange={(isOpen) => {
        if (isOpen) onPress?.();
      }}
    >
      <ActionButton size="L" isQuiet aria-label="Notifications">
        <Bell />
      </ActionButton>

      <Popover
        placement="bottom end"
        aria-label="Notifications"
        hideArrow
        padding="none"
      >
        <div
          className={style({
            width: 360,
            maxWidth: "full",
            display: "flex",
            flexDirection: "column",
          })}
        >
          {/* Header */}

          <div
            className={style({
              padding: 16,
              font: "title",
            })}
          >
            Notifications
          </div>

          <Divider size="S" styles={style({ marginX: 16 })} />

          {/* Content */}

          <div
            className={style({
              maxHeight: 400,
              overflowY: "auto",
            })}
          >
            {notifications.length === 0 ? (
              <div
                className={style({
                  minHeight: 240,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 16,
                })}
              >
                <IllustratedMessage>
                  <FolderOpen />
                  <Content>
                    Activity and notifications will appear here.
                  </Content>
                </IllustratedMessage>
              </div>
            ) : (
              ["Today", "Earlier"].map((group) => {
                const items = notifications.filter(
                  (item) => item.group === group,
                );

                if (items.length === 0) return null;

                return (
                  <section key={group}>
                    <div
                      className={style({
                        font: "title-sm",
                        paddingX: 16,
                        paddingY: 12,
                      })}
                    >
                      {group}
                    </div>

                    <ListView
                      aria-label={group}
                      selectionMode="none"
                      overflowMode="wrap"
                      isQuiet
                      styles={style({
                        width: "full",
                      })}
                    >
                      {items.map((item) => (
                        <ListViewItem
                          key={item.id}
                          id={item.id}
                          textValue={`${item.name} ${item.message}`}
                        >
                          <Image src={item.image} alt="" />

                          <Text>
                            <strong>{item.name}</strong> {item.message}
                          </Text>

                          <Text slot="description">{item.time}</Text>

                          <ActionMenu
                            size="S"
                            isQuiet
                            align="end"
                            aria-label={`Actions for ${item.name}`}
                          >
                            <MenuItem
                              onAction={() => dismissNotification(item.id)}
                            >
                              Dismiss
                            </MenuItem>
                          </ActionMenu>
                        </ListViewItem>
                      ))}
                    </ListView>
                  </section>
                );
              })
            )}
          </div>
        </div>
      </Popover>
    </DialogTrigger>
  );
}
