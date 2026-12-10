import { useState, type FormEvent } from "react";
import { Button, ButtonGroup, Content, Dialog, DialogTrigger, Heading } from "@react-spectrum/s2/Dialog";
import { Form } from "@react-spectrum/s2/Form";
import { TextField } from "@react-spectrum/s2/TextField";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { demoPassword } from "@/providers/prototypeAccount";
import { fieldWidth, mutedText } from "./account.styles";

function PasswordForm({ close, onChange }: { close: () => void; onChange: (current: string, replacement: string) => boolean }) {
  const [current, setCurrent] = useState("");
  const [replacement, setReplacement] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState<{ field: "current" | "replacement" | "confirmation"; message: string }>();

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (replacement.length < 6 || replacement === current) {
      setError({ field: "replacement", message: "Gunakan kata sandi baru yang berbeda dan berisi minimal 6 karakter." });
    } else if (replacement !== confirmation) {
      setError({ field: "confirmation", message: "Konfirmasi harus sama dengan kata sandi baru." });
    } else if (!onChange(current, replacement)) {
      setError({ field: "current", message: "Kata sandi saat ini tidak cocok." });
    } else {
      close();
      ToastQueue.positive("Kata sandi diubah. Sesi perangkat lain diakhiri.");
    }
  }

  return (
    <>
      <Heading slot="title">Ubah kata sandi</Heading>
      <Content>
        <p className={`mb-4 ${mutedText}`}>Kata sandi awal akun demo adalah <code>{demoPassword}</code>. Sesi perangkat lain akan diakhiri setelah perubahan.</p>
        <Form id="change-account-password" validationBehavior="aria" onSubmit={save}>
          <TextField label="Kata sandi saat ini" type="password" autoComplete="current-password" value={current} autoFocus isRequired styles={fieldWidth}
            onChange={value => { setCurrent(value); setError(undefined); }} isInvalid={error?.field === "current"} errorMessage={error?.field === "current" ? error.message : undefined} />
          <TextField label="Kata sandi baru" type="password" autoComplete="new-password" value={replacement} isRequired styles={fieldWidth}
            onChange={value => { setReplacement(value); setError(undefined); }} isInvalid={error?.field === "replacement"} errorMessage={error?.field === "replacement" ? error.message : undefined} />
          <TextField label="Konfirmasi kata sandi baru" type="password" autoComplete="new-password" value={confirmation} isRequired styles={fieldWidth}
            onChange={value => { setConfirmation(value); setError(undefined); }} isInvalid={error?.field === "confirmation"} errorMessage={error?.field === "confirmation" ? error.message : undefined} />
        </Form>
      </Content>
      <ButtonGroup>
        <Button variant="secondary" onPress={close}>Batal</Button>
        <Button type="submit" form="change-account-password" variant="accent">Simpan kata sandi</Button>
      </ButtonGroup>
    </>
  );
}

export default function PasswordEditor({ onChange }: { onChange: (current: string, replacement: string) => boolean }) {
  return (
    <DialogTrigger>
      <Button variant="secondary" fillStyle="outline">Ubah kata sandi</Button>
      <Dialog size="S">{({ close }) => <PasswordForm close={close} onChange={onChange} />}</Dialog>
    </DialogTrigger>
  );
}
