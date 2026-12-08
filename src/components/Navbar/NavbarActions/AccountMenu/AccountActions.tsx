import { Menu, MenuItem, MenuSection, Text } from "@react-spectrum/s2/Menu";
import User from "@react-spectrum/s2/icons/User";
import Settings from "@react-spectrum/s2/icons/Settings";

interface AccountActionsProps { onAction?: (key: string) => void }

export default function AccountActions({ onAction }: AccountActionsProps) {
  return (
    <Menu aria-label="Account" onAction={(key) => onAction?.(String(key))}>
      <MenuSection aria-label="Account preferences">
        <MenuItem id="profile" textValue="My profile">
          <User />
          <Text slot="label">My profile</Text>
        </MenuItem>

        <MenuItem id="settings" textValue="Settings">
          <Settings />
          <Text slot="label">Settings</Text>
        </MenuItem>
      </MenuSection>

      <MenuSection aria-label="Other actions">
        <MenuItem id="switch-role">Switch Role</MenuItem>
        <MenuItem id="help">Help &amp; support</MenuItem>

        <MenuItem id="sign-out">Sign out</MenuItem>
      </MenuSection>
    </Menu>
  );
}
