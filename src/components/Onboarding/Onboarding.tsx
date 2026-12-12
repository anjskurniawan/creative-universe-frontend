"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import { departments } from "@/providers/prototypeAccount";
import { normalizeWhatsApp } from "@/components/Account/profileValidation";
import LoginArtwork from "@/components/Login/LoginArtwork";
import LoginFooter from "@/components/Login/LoginFooter";

const fullWidth = style({ width: "full" });
const title = style({ font: "title-lg", fontWeight: "bold", color: "gray-900" });
const text = style({ font: "ui-sm", color: "gray-700" });
const options = ["Creative", ...departments];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState<"name" | "details">("name");
  const [name, setName] = useState("");
  const [division, setDivision] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [errors, setErrors] = useState({ name: "", division: "", whatsapp: "" });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === "name") {
      if (!/^[\p{L}\p{M}][\p{L}\p{M} .’'\-]*$/u.test(name.trim()) || name.trim().length > 120) {
        setErrors({ name: "Masukkan nama lengkap yang valid.", division: "", whatsapp: "" });
        return;
      }
      setName(name.trim().replace(/ +/g, " "));
      setErrors({ name: "", division: "", whatsapp: "" });
      setStep("details");
      return;
    }
    const next = { name: "", division: options.includes(division) ? "" : "Pilih divisi Anda.", whatsapp: normalizeWhatsApp(whatsapp) ? "" : "Masukkan nomor WhatsApp yang valid, misalnya +6281212345678." };
    setErrors(next);
    if (next.division || next.whatsapp) return;
    if (division === "Creative") {
      router.push("/onboarding/status");
    } else {
      router.push("/");
    }
  }

  return <div lang="id" className={`flex min-h-dvh flex-1 flex-col ${style({ backgroundColor: "base" })}`}>
    <main className="flex flex-1 items-center justify-center px-6 py-8 xl:px-8">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[minmax(0,584px)_minmax(0,440px)] lg:justify-center lg:gap-16 xl:gap-24">
        <LoginArtwork />
        <section aria-labelledby="onboarding-title" className="mx-auto w-full max-w-[400px] py-4 sm:py-6">
          <header className="flex flex-col items-center gap-3 text-center">
            <Image src="/login/crea.svg" alt="Creative Universe" width={24} height={26} unoptimized />
            <p className={`mt-3 ${text}`}>Langkah {step === "name" ? "1" : "2"} dari 2</p>
            <h1 id="onboarding-title" className={title}>{step === "name" ? "Lengkapi profil Anda" : "Lengkapi informasi Anda"}</h1>
            <p className={text}>{step === "name" ? "Mulai dengan nama lengkap Anda." : "Pilih divisi dan isi nomor WhatsApp untuk melanjutkan."}</p>
          </header>
          <form noValidate onSubmit={submit} className="mt-8 flex flex-col gap-4">
            {step === "name" ? <TextField label="Nama lengkap" name="name" autoComplete="name" value={name} onChange={value => { setName(value); setErrors({ ...errors, name: "" }); }} isRequired isInvalid={!!errors.name} errorMessage={errors.name} styles={fullWidth} /> : <>
              <Picker label="Divisi" placeholder="Pilih divisi" selectedKey={division || null} onSelectionChange={key => { setDivision(String(key ?? "")); setErrors({ ...errors, division: "" }); }} isRequired isInvalid={!!errors.division} errorMessage={errors.division} styles={fullWidth}>
                {options.map(item => <PickerItem key={item} id={item}>{item}</PickerItem>)}
              </Picker>
              <TextField label="Nomor WhatsApp" name="whatsapp" type="tel" autoComplete="tel" value={whatsapp} onChange={value => { setWhatsapp(value); setErrors({ ...errors, whatsapp: "" }); }} isRequired isInvalid={!!errors.whatsapp} errorMessage={errors.whatsapp} styles={fullWidth} />
            </>}
            <Button type="submit" variant="primary" fillStyle="fill" styles={style({ width: "full", marginTop: 8 })}>{step === "name" ? "Berikutnya" : "Lanjutkan"}</Button>
            {step === "details" && <Button variant="secondary" fillStyle="outline" onPress={() => setStep("name")} styles={fullWidth}>Kembali</Button>}
          </form>
        </section>
      </div>
    </main>
    <LoginFooter />
  </div>;
}
