"use client";

import { Container } from "@/components/Layout";
import { focusRing, setColorScheme, style } from "@react-spectrum/s2/style" with { type: "macro" };
import { useTheme } from "@/providers/ThemeProvider";

import {
  Picker,
  PickerItem
} from "@react-spectrum/s2/Picker";

import {
  Select,
  Label,
  Button,
  SelectValue,
  Popover,
  ListBox,
  ListBoxItem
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
  backgroundColor: {
    default: "layer-2",
    isHovered: "gray-100",
    isPressed: "gray-200",
  },
  borderColor: {
    default: "gray-500",
    isHovered: "gray-700",
  },
  borderStyle: "solid",
  borderWidth: 1,
  borderRadius: "default",
  cursor: "pointer",
});

const optionStyle = style({
  ...focusRing(),
  font: "ui",
  borderRadius: "default",
  backgroundColor: {
    default: "transparent",
    isHovered: "gray-100",
    isFocused: "gray-200",
    isPressed: "gray-300",
    isSelected: "accent-subtle",
    isDisabled: "transparent",
  },
  color: {
    default: "neutral",
    isSelected: "accent",
    isDisabled: "disabled",
  },
  cursor: { default: "pointer", isDisabled: "default" },
});

const options = [
  { id: "viewer", name: "Viewer" },
  { id: "editor", name: "Editor" },
  { id: "admin", name: "Administrator" },
  { id: "owner", name: "Owner" }
];

export default function PickerPlayground() {
  const { isDarkMode } = useTheme();
  const colorScheme = isDarkMode ? "dark" : "light";
  return (
    <Container className={`min-h-screen py-8 ${pageStyle}`}>

      <h1 className={`mb-2 ${headingStyle}`}>
        Component Playground
      </h1>

      <p className={`mb-8 ${detailStyle}`}>
        Spectrum 2 and React Aria integration test
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* SPECTRUM 2 */}

        <section className={`min-w-0 p-6 ${panelStyle}`}>
          <h2 className={`mb-2 ${titleStyle}`}>
            React Spectrum 2
          </h2>

          <p className={`mb-8 ${detailStyle}`}>
            Native Spectrum styling
          </p>

          <Picker
            label="Permissions"
            defaultValue="editor"
          >
            {options.map(item => (
              <PickerItem
                key={item.id}
                id={item.id}
                textValue={item.name}
                isDisabled={item.id === "owner"}
              >
                {item.name}
              </PickerItem>
            ))}
          </Picker>
        </section>

        {/* REACT ARIA RAW */}

        <section className={`min-w-0 p-6 ${panelStyle}`}>
          <h2 className={`mb-2 ${titleStyle}`}>
            React Aria Raw
          </h2>

          <p className={`mb-8 ${detailStyle}`}>
            No custom styling
          </p>

          <Select defaultValue="editor">
            <Label>Permissions</Label>

            <Button>
              <SelectValue />
              <span aria-hidden="true"> ▾</span>
            </Button>

            <Popover>
              <ListBox>
                {options.map(item => (
                  <ListBoxItem
                    key={item.id}
                    id={item.id}
                    textValue={item.name}
                    isDisabled={item.id === "owner"}
                  >
                    {item.name}
                  </ListBoxItem>
                ))}
              </ListBox>
            </Popover>
          </Select>
        </section>

        {/* REACT ARIA CUSTOM */}

        <section className={`min-w-0 p-6 ${panelStyle}`}>
          <h2 className={`mb-2 ${titleStyle}`}>
            React Aria Custom
          </h2>

          <p className={`mb-8 ${detailStyle}`}>
            Custom Spectrum Style Macros + Tailwind layout
          </p>

          <Select
            defaultValue="editor"
            className="flex w-full flex-col gap-2"
          >
            <Label className={style({ font: "ui", fontWeight: "medium" })}>
              Permissions
            </Label>

            <Button className={state => `flex w-full items-center justify-between gap-2 px-4 py-3 ${triggerStyle(state)}`}>
              <SelectValue />
              <span aria-hidden="true">▾</span>
            </Button>

            <Popover className={`w-(--trigger-width) p-1 ${popoverStyle({ colorScheme })}`}>

              <ListBox className={style({ outlineStyle: "none" })}>

                {options.map(item => (
                  <ListBoxItem
                    key={item.id}
                    id={item.id}
                    textValue={item.name}
                    isDisabled={item.id === "owner"}
                    className={state => `px-3 py-2.5 ${optionStyle(state)}`}
                  >
                    {({ isSelected }) => (
                      <div className="flex items-center justify-between">
                        <span>{item.name}</span>
                        {isSelected && <span aria-hidden="true">✓</span>}
                      </div>
                    )}
                  </ListBoxItem>
                ))}

              </ListBox>
            </Popover>
          </Select>
        </section>

      </div>
    </Container>
  );
}
