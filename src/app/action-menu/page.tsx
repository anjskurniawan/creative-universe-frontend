"use client";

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

export default function ActionMenuTest() {
  const [spectrumAction, setSpectrumAction] = useState("None");
  const [ariaAction, setAriaAction] = useState("None");

  return (
    <main className="min-h-screen bg-neutral-100 p-10 text-neutral-900">

      <h1 className="mb-2 text-3xl font-bold">
        ActionMenu Playground
      </h1>

      <p className="mb-10 text-sm text-neutral-500">
        Spectrum 2 and React Aria
      </p>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* SPECTRUM 2 */}

        <section className="rounded-xl bg-white p-6">

          <h2 className="mb-6 text-lg font-semibold">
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

          <p className="mt-6 text-sm">
            Last action: {spectrumAction}
          </p>

        </section>

        {/* REACT ARIA */}

        <section className="rounded-xl bg-white p-6">

          <h2 className="mb-6 text-lg font-semibold">
            React Aria Custom
          </h2>

          <MenuTrigger>

            <Button
              aria-label="Custom actions"
              className="flex size-9 items-center justify-center rounded-md bg-neutral-100 text-lg text-neutral-900 data-[hovered]:bg-neutral-200 data-[pressed]:bg-neutral-300 data-[focus-visible]:outline-2 data-[focus-visible]:outline-blue-500"
            >
              ···
            </Button>

            <Popover className="min-w-48 rounded-lg border border-solid border-neutral-200 bg-white p-1 shadow-lg">

              <Menu className="outline-none">

                {["Copy", "Cut", "Paste"].map(action => (
                  <AriaMenuItem
                    key={action}
                    id={action}
                    textValue={action}
                    onAction={() => setAriaAction(action)}
                    className="cursor-pointer rounded-md px-4 py-3 text-sm text-neutral-900 outline-none data-[focused]:bg-neutral-100"
                  >
                    {action}
                  </AriaMenuItem>
                ))}

              </Menu>

            </Popover>

          </MenuTrigger>

          <p className="mt-6 text-sm">
            Last action: {ariaAction}
          </p>

        </section>

      </div>
    </main>
  );
}
