"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Button } from "@react-spectrum/s2/Button";
import { Checkbox } from "@react-spectrum/s2/Checkbox";
import { Divider } from "@react-spectrum/s2/Divider";
import { TextField } from "@react-spectrum/s2/TextField";
import ChevronLeft from "@react-spectrum/s2/icons/ChevronLeft";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import LoginSupport from "./LoginSupport";
import LoginFooter from "./LoginFooter";

type Step = "username" | "password";

export default function LoginForm() {
  const [step, setStep] = useState<Step>("username");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPassword = step === "password";

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  function changeStep(next: Step) {
    if (timer.current !== null) clearTimeout(timer.current);
    setPending(false);
    setHasMoved(true);
    setError("");
    setNotice("");
    setPassword("");
    setVisible(false);
    setStep(next);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    if (!isPassword) {
      if (!username.trim()) {
        setError("Masukkan username Anda.");
        return;
      }
      setUsername(username.trim());
      changeStep("password");
      return;
    }
    if (!password) {
      setError("Masukkan kata sandi Anda.");
      return;
    }
    // Local-only feedback; no request, storage, or session creation.
    setPending(true);
    setError("");
    setNotice("");
    timer.current = setTimeout(() => {
      setPassword("");
      setVisible(false);
      setPending(false);
      setNotice("Simulasi masuk selesai. Tidak ada kredensial yang dikirim.");
    }, 1500);
  }

  return (
    <div className="mx-auto flex w-full max-w-[440px] min-w-0 flex-col gap-6">
      <section aria-labelledby="login-heading" className={`w-full rounded-xl p-6 sm:p-10 ${style({ backgroundColor: "layer-1" })}`}>
        <header className="relative flex flex-col items-center gap-3 text-center">
          {isPassword && (
            <div className="absolute left-0 top-0">
              <ActionButton size="M" isQuiet aria-label="Kembali ke username" isDisabled={pending} onPress={() => changeStep("username")}>
                <ChevronLeft />
              </ActionButton>
            </div>
          )}
          <Image src="/login/crea.svg" alt="Creative Universe" width={32} height={35} unoptimized />
          <h1 id="login-heading" className={`mt-3 text-2xl font-semibold ${style({ color: "gray-900" })}`}>
            {isPassword ? "Masukkan kata sandi" : "Masuk"}
          </h1>
          <p className={style({ font: "ui", color: "gray-700" })}>
            {isPassword ? "Gunakan kata sandi akun PastiSukses Anda." : "Gunakan akun PastiSukses Anda."}
          </p>
          {isPassword && <p className={`max-w-full break-all ${style({ font: "ui", color: "gray-900" })}`}>{username}</p>}
        </header>
        <form noValidate onSubmit={submit} className="mt-8 flex flex-col gap-4">
          {isPassword ? (
            <>
              <TextField key="password" label="Kata sandi" name="password" type={visible ? "text" : "password"} autoComplete="current-password" autoFocus={hasMoved} size="L" isRequired isDisabled={pending} isInvalid={!!error} errorMessage={error} value={password} onChange={value => {setPassword(value); setError(""); setNotice("");}} styles={style({ width: "full" })} />
              <Checkbox isSelected={visible} onChange={setVisible} isDisabled={pending}>Tampilkan kata sandi</Checkbox>
            </>
          ) : (
            <>
              <TextField key="username" label="Username" name="username" autoComplete="username" autoCapitalize="none" spellCheck={false} autoFocus={hasMoved} size="L" isRequired isInvalid={!!error} errorMessage={error} value={username} onChange={value => {setUsername(value); setError("");}} styles={style({ width: "full" })} />
              <div className="self-start"><LoginSupport kind="recovery" /></div>
            </>
          )}
          <Button type="submit" variant="accent" size="L" isPending={pending} styles={style({ width: "full", marginTop: 8 })}>
            {isPassword ? "Masuk" : "Berikutnya"}
          </Button>
          {notice && <p role="status" className={style({ font: "detail", color: "gray-700" })}>{notice}</p>}
        </form>
        <div className="mt-8 flex flex-col gap-3">
          <Divider size="S" />
          <p className={`text-center ${style({ font: "detail", color: "gray-700" })}`}>Mengalami kesulitan?</p>
          <LoginSupport kind="support" />
        </div>
      </section>
      <LoginFooter />
    </div>
  );
}
