"use client";

import type { ReactElement, ReactNode } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { ButtonGroup, Content, Dialog, DialogTrigger, Heading } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import css from "./EditDialog.module.css";

const surface = style({ backgroundColor: "layer-1" });

export interface EditDialogProps {
  title: string;
  trigger: ReactElement;
  children: ReactNode;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSave?: () => void;
  formId?: string;
  isSaveDisabled?: boolean;
  hideRequiredIndicator?: boolean;
}

export function EditDialog({ title, trigger, children, isOpen, onOpenChange, onSave, formId, isSaveDisabled = false, hideRequiredIndicator = false }: EditDialogProps) {
  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
      {trigger}
      <Dialog size="S" UNSAFE_className={[css.dialog, surface, hideRequiredIndicator && css.hideRequiredIndicator].filter(Boolean).join(" ")}>
        <Heading slot="title">{title}</Heading>
        <Content>{children}</Content>
        <ButtonGroup>
          <Button variant="secondary" UNSAFE_className={css.cancel} onPress={() => onOpenChange(false)}>Cancel</Button>
          <Button variant="accent" UNSAFE_className={css.save} type={formId ? "submit" : "button"} form={formId} onPress={onSave} isDisabled={isSaveDisabled}>Save</Button>
        </ButtonGroup>
      </Dialog>
    </DialogTrigger>
  );
}
