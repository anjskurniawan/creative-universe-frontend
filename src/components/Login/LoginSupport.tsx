"use client";

import { useId, useState, type FormEvent } from "react";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Dialog, DialogTrigger, Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

function SupportForm({ close, submitted, onSubmit, formId }: { close: () => void; submitted: boolean; onSubmit: () => void; formId: string }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <>
      <Heading slot="title">Laporkan Kendala Login</Heading>
      <Content>
        {submitted ? (
          <p role="status">Simulasi laporan selesai. Tidak ada tiket atau data kontak yang dikirim.</p>
        ) : (
          <form id={formId} onSubmit={submit} className="flex flex-col gap-4">
            <p className={style({ font: "ui", color: "gray-700" })}>Jelaskan kendala Anda dan sertakan kontak yang dapat dihubungi. Jangan masukkan kata sandi.</p>
            <TextArea label="Uraian kendala" name="description" isRequired styles={style({ width: "full" })} />
            <TextField label="Email" name="email" type="email" isRequired styles={style({ width: "full" })} />
            <TextField label="Nomor WhatsApp" name="whatsapp" type="tel" isRequired styles={style({ width: "full" })} />
          </form>
        )}
      </Content>
      <ButtonGroup>
        {submitted ? <Button variant="primary" onPress={close}>Tutup</Button> : <>
          <Button variant="secondary" onPress={close}>Batal</Button>
          <Button variant="accent" type="submit" form={formId}>Kirim laporan</Button>
        </>}
      </ButtonGroup>
    </>
  );
}

export default function LoginSupport({ kind }: { kind: "recovery" | "support" }) {
  const [submitted, setSubmitted] = useState(false);
  const formId = useId();
  return (
    <DialogTrigger onOpenChange={open => { if (open) setSubmitted(false); }}>
      <ActionButton isQuiet size="M" styles={kind === "support" ? style({ width: "full" }) : undefined}>
        {kind === "recovery" ? "Lupa nama pengguna Anda?" : "Laporkan Kendala Login"}
      </ActionButton>
      <Dialog size="S">
        {({ close }) => kind === "recovery" ? (
          <>
            <Heading slot="title">Lupa nama pengguna</Heading>
            <Content><p>Hubungi tim IT untuk bantuan pemulihan akun PastiSukses. Untuk kendala lain, gunakan Laporkan Kendala Login.</p></Content>
            <ButtonGroup><Button variant="primary" onPress={close}>Tutup</Button></ButtonGroup>
          </>
        ) : <SupportForm close={close} submitted={submitted} onSubmit={() => setSubmitted(true)} formId={formId} />}
      </Dialog>
    </DialogTrigger>
  );
}
