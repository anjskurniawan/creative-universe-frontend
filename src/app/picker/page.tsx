"use client";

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

const options = [
  { id: "viewer", name: "Viewer" },
  { id: "editor", name: "Editor" },
  { id: "admin", name: "Administrator" },
  { id: "owner", name: "Owner" }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-100 p-10 text-neutral-900">

      <h1 className="mb-2 text-3xl font-bold">
        Component Playground
      </h1>

      <p className="mb-10 text-sm text-neutral-500">
        Spectrum 2 and React Aria integration test
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* SPECTRUM 2 */}

        <section className="rounded-xl bg-white p-6">
          <h2 className="mb-2 text-lg font-semibold">
            React Spectrum 2
          </h2>

          <p className="mb-8 text-sm text-neutral-500">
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

        <section className="rounded-xl bg-white p-6">
          <h2 className="mb-2 text-lg font-semibold">
            React Aria Raw
          </h2>

          <p className="mb-8 text-sm text-neutral-500">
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

        <section className="rounded-xl bg-white p-6">
          <h2 className="mb-2 text-lg font-semibold">
            React Aria Custom
          </h2>

          <p className="mb-8 text-sm text-neutral-500">
            Custom Tailwind styling
          </p>

          <Select
            defaultValue="editor"
            className="flex w-full flex-col gap-2"
          >
            <Label className="text-sm font-medium">
              Permissions
            </Label>

            <Button className="flex w-full cursor-pointer items-center justify-between rounded-md bg-neutral-900 px-4 py-3 text-sm text-white data-[hovered]:bg-neutral-700 data-[focus-visible]:outline-2 data-[focus-visible]:outline-blue-500">
              <SelectValue />
              <span aria-hidden="true">▾</span>
            </Button>

            <Popover className="w-(--trigger-width) rounded-lg border border-solid border-neutral-200 bg-white p-1 text-neutral-900 shadow-lg">

              <ListBox className="outline-none">

                {options.map(item => (
                  <ListBoxItem
                    key={item.id}
                    id={item.id}
                    textValue={item.name}
                    isDisabled={item.id === "owner"}
                    className="cursor-pointer rounded-md px-3 py-2.5 text-sm outline-none data-[focused]:bg-neutral-100 data-[selected]:bg-neutral-900 data-[selected]:text-white data-[disabled]:cursor-not-allowed data-[disabled]:opacity-30"
                  >
                    {({ isSelected }) => (
                      <div className="flex items-center justify-between">
                        <span>{item.name}</span>
                        {isSelected && <span>✓</span>}
                      </div>
                    )}
                  </ListBoxItem>
                ))}

              </ListBox>
            </Popover>
          </Select>
        </section>

      </div>
    </main>
  );
}
