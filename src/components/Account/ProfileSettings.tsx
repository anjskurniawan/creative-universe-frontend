import { useState, type FormEvent } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Form } from "@react-spectrum/s2/Form";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import { departments, getPrototypeAccount } from "@/providers/prototypeAccount";
import AccountDetails from "./AccountDetails";
import PhotoEditor from "./PhotoEditor";
import { isNameCorrection, normalizeWhatsApp } from "./profileValidation";
import { fieldWidth, mutedText, sectionTitle, surface } from "./account.styles";

export default function ProfileSettings() {
  const { role, account, updateAccount } = usePrototypeAccount();
  const canEditName = role === "user";
  const canEditWhatsApp = role === "creative" || role === "leader";
  const initialValue = canEditName ? account.name : account.whatsapp ?? "";
  const [value, setValue] = useState(initialValue);
  const [division, setDivision] = useState(account.division);
  const [error, setError] = useState("");

  const readOnly = [
    ...(!canEditName ? [["Nama lengkap", account.name] as const] : []),
    ["Username", account.username] as const,
    ["Email", account.email] as const,
    ...(!canEditWhatsApp ? [["WhatsApp", account.whatsapp] as const] : []),
  ];

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (canEditName) {
      const correction = value.trim().replace(/ +/g, " ");
      if (!isNameCorrection(correction, getPrototypeAccount(role).name)) {
        setError("Gunakan nama yang sesuai dengan nama profil. Untuk perubahan resmi, hubungi pengelola akun.");
        return;
      }
      updateAccount({ name: correction });
      setValue(correction);
    } else if (canEditWhatsApp) {
      const normalized = normalizeWhatsApp(value);
      if (!normalized) {
        setError("Masukkan nomor WhatsApp yang valid, misalnya +6281212345678.");
        return;
      }
      updateAccount({ whatsapp: normalized });
      setValue(normalized);
    }
    setError("");
    ToastQueue.positive("Informasi profil disimpan.");
  }

  function saveDivision() {
    if (!canEditName || !departments.includes(division)) return;
    updateAccount({ division });
    ToastQueue.positive("Divisi disimpan.");
  }

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <section aria-labelledby="personal-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
        <h2 id="personal-title" className={sectionTitle}>Informasi profil</h2>
        <div className="my-4"><AccountDetails items={readOnly} /></div>
        <p className={mutedText}>
          {account.source === "Doran"
            ? "Username dan email mengikuti data Doran."
            : "Koreksi data akun lokal dikelola oleh pengelola akun."}
        </p>
        {(canEditName || canEditWhatsApp) && (
          <div className="mt-5 max-w-sm">
            <Form validationBehavior="aria" onSubmit={saveProfile}>
              <TextField
                label={canEditName ? "Nama lengkap" : "Nomor WhatsApp"}
                autoComplete={canEditName ? "name" : "tel"}
                type={canEditWhatsApp ? "tel" : "text"}
                value={value}
                onChange={next => { setValue(next); setError(""); }}
                isRequired
                isInvalid={Boolean(error)}
                errorMessage={error}
                maxLength={canEditName ? 120 : 40}
                styles={fieldWidth}
              />
              <div><Button type="submit" variant="accent" isDisabled={value.trim() === initialValue}>Simpan profil</Button></div>
            </Form>
          </div>
        )}
      </section>

      <PhotoEditor name={account.name} source={account.avatarSrc} onSave={avatarSrc => updateAccount({ avatarSrc })} />

      <section aria-labelledby="division-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
        <h2 id="division-title" className={sectionTitle}>Divisi</h2>
        {canEditName ? (
          <>
            <p className={`mt-1 ${mutedText}`}>Anda dapat berpindah ke divisi aktif lain di luar Creative.</p>
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <div className="w-full max-w-64">
                <Picker label="Divisi Anda" selectedKey={division} onSelectionChange={key => { if (key !== null) setDivision(String(key)); }} styles={fieldWidth}>
                  {departments.map(option => <PickerItem id={option} key={option}>{option}</PickerItem>)}
                </Picker>
              </div>
              <Button variant="accent" isDisabled={division === account.division} onPress={saveDivision}>Simpan divisi</Button>
            </div>
          </>
        ) : (
          <>
            <div className="my-4"><AccountDetails items={[["Divisi Anda", account.division]]} /></div>
            <p className={mutedText}>Hubungi pengelola akun yang berwenang untuk perubahan divisi.</p>
          </>
        )}
      </section>
    </div>
  );
}
