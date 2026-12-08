"use client";

import { Container } from "@/components/Layout";
import { focusRing, setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";

import { useState } from "react";

import {
  ActionMenu,
  MenuItem,
  Text,
  Keyboard
} from "@react-spectrum/s2/ActionMenu";

import Copy from "@react-spectrum/s2/icons/Copy";
import Cut from "@react-spectrum/s2/icons/Cut";
import Paste from "@react-spectrum/s2/icons/Paste";

import {
  MenuTrigger,
  Button,
  Popover,
  Menu,
  MenuItem as AriaMenuItem
} from "react-aria-components";

const pageStyle = style({ backgroundColor: "base" });
const panelStyle = style({ backgroundColor: "layer-1", borderRadius: "lg" });
const headingStyle = style({ font: "heading-xl" });
const titleStyle = style({ font: "title" });
const detailStyle = style({ font: "body-sm", color: "neutral-subdued" });

const popoverStyle = style({
  ...setColorScheme(),
  backgroundColor: "elevated",
  borderColor: "gray-300",
  borderStyle: "solid",
  borderWidth: 1,
  borderRadius: "default",
  boxShadow: "elevated",
});

const triggerStyle = style({
  ...focusRing(),
  font: "ui",
  color: "neutral",
  borderRadius: "default",
  backgroundColor: {
    default: "gray-100",
    isHovered: "gray-200",
    isPressed: "gray-300",
  },
  cursor: "pointer",
});

const menuItemStyle = style({
  ...focusRing(),
  font: "ui",
  borderRadius: "default",
  backgroundColor: {
    default: "transparent",
    isHovered: "gray-100",
    isFocused: "gray-200",
    isPressed: "gray-300",
  },
  cursor: "pointer",
});

export default function ActionMenuPlayground() {
  const { isDarkMode } = useTheme();
  const colorScheme = isDarkMode ? "dark" : "light";
  const [spectrumAction, setSpectrumAction] = useState("None");
  const [ariaAction, setAriaAction] = useState("None");

  return (
    <Container className={`min-h-screen py-8 ${pageStyle}`}>

      <h1 className={`mb-2 ${headingStyle}`}>
        ActionMenu Playground
      </h1>

      <p className={`mb-8 ${detailStyle}`}>
        Spectrum 2 and React Aria
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* SPECTRUM 2 */}

        <section className={`min-w-0 p-6 ${panelStyle}`}>

          <h2 className={`mb-6 ${titleStyle}`}>
            React Spectrum 2
          </h2>

          <ActionMenu aria-label="Spectrum actions">

            <MenuItem
              textValue="Copy"
              onAction={() => setSpectrumAction("Copy")}
            >
              <Copy />
              <Text slot="label">Copy</Text>
              <Text slot="description">
                Copy the selected text
              </Text>
              <Keyboard>Ctrl+C</Keyboard>
            </MenuItem>

            <MenuItem
              textValue="Cut"
              onAction={() => setSpectrumAction("Cut")}
            >
              <Cut />
              <Text slot="label">Cut</Text>
              <Text slot="description">
                Cut the selected text
              </Text>
              <Keyboard>Ctrl+X</Keyboard>
            </MenuItem>

            <MenuItem
              textValue="Paste"
              onAction={() => setSpectrumAction("Paste")}
            >
              <Paste />
              <Text slot="label">Paste</Text>
              <Text slot="description">
                Paste the copied text
              </Text>
              <Keyboard>Ctrl+V</Keyboard>
            </MenuItem>

          </ActionMenu>

          <p className={`mt-6 ${detailStyle}`}>
            Last action: {spectrumAction}
          </p>

        </section>

        {/* REACT ARIA */}

        <section className={`min-w-0 p-6 ${panelStyle}`}>

          <h2 className={`mb-6 ${titleStyle}`}>
            React Aria Custom
          </h2>

          <MenuTrigger>

            <Button
              aria-label="Custom actions"
              className={state => `flex size-9 items-center justify-center ${triggerStyle(state)}`}
            >
              ···
            </Button>

            <Popover className={`min-w-48 p-1 ${popoverStyle({ colorScheme })}`}>

              <Menu className={style({ outlineStyle: "none" })}>

                {["Copy", "Cut", "Paste"].map(action => (
                  <AriaMenuItem
                    key={action}
                    id={action}
                    textValue={action}
                    onAction={() => setAriaAction(action)}
                    className={state => `px-4 py-3 ${menuItemStyle(state)}`}
                  >
                    {action}
                  </AriaMenuItem>
                ))}

              </Menu>

            </Popover>

          </MenuTrigger>

          <p className={`mt-6 ${detailStyle}`}>
            Last action: {ariaAction}
          </p>

        </section>

      </div>
    </Container>
  );
}
