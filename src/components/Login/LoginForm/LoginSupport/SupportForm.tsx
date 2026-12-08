import type { FormEvent } from "react";
import { Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function SupportForm({ close, submitted, onSubmit, formId }: { close: () => void; submitted: boolean; onSubmit: () => void; formId: string }) {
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

