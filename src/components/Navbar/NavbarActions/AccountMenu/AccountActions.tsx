import { Menu, MenuItem, MenuSection, Text } from "@react-spectrum/s2/Menu";
import User from "@react-spectrum/s2/icons/User";
import Settings from "@react-spectrum/s2/icons/Settings";
import type { AccountAction } from "./account.types";

interface AccountActionsProps {
  onAction?: (key: AccountAction) => void;
}

export default function AccountActions({ onAction }: AccountActionsProps) {
  return (
    // Spectrum exposes a generic Key; this menu owns all of its typed item IDs.
    <Menu aria-label="Account" onAction={(key) => onAction?.(String(key) as AccountAction)}>
      <MenuSection aria-label="Account preferences">
        <MenuItem id={"profile" satisfies AccountAction} textValue="My profile">
          <User />
          <Text slot="label">My profile</Text>
        </MenuItem>

        <MenuItem id={"settings" satisfies AccountAction} textValue="Settings">
          <Settings />
          <Text slot="label">Settings</Text>
        </MenuItem>
      </MenuSection>

      <MenuSection aria-label="Other actions">
        <MenuItem id={"switch-role" satisfies AccountAction}>Switch Role</MenuItem>
        <MenuItem id={"help" satisfies AccountAction}>Help &amp; support</MenuItem>

        <MenuItem id={"sign-out" satisfies AccountAction}>Sign out</MenuItem>
      </MenuSection>
    </Menu>
  );
}
