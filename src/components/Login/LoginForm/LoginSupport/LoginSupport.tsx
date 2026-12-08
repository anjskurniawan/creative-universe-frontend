"use client";

import { useId, useState } from "react";
import { Button as AriaButton } from "react-aria-components";
import { Dialog, DialogTrigger } from "@react-spectrum/s2/Dialog";
import { style, focusRing } from "@react-spectrum/s2/style" with { type: "macro" };
import SupportForm from "./SupportForm";

const triggerStyle = style<{ isFocusVisible: boolean }>({ ...focusRing(), font: "ui-sm", color: "accent", textDecoration: { default: "none", ":hover": "underline" } });

export default function LoginSupport() {
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();
  return (
    <DialogTrigger onOpenChange={open => { if (open) setSubmitted(false); }}>
      <AriaButton type="button" className={(state) => `inline cursor-pointer bg-transparent p-0 align-baseline ${triggerStyle(state)}`}>
        Laporkan kendala login
      </AriaButton>
      <Dialog size="S">
        {({ close }) => <SupportForm close={close} submitted={submitted} onSubmit={() => setSubmitted(true)} formId={formId} />}
      </Dialog>
    </DialogTrigger>
  );
}
