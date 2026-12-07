"use client";

import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { Button } from "@react-spectrum/s2/Button";
import { Checkbox } from "@react-spectrum/s2/Checkbox";
import { Divider } from "@react-spectrum/s2/Divider";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import LoginSupport from "./LoginSupport";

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
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const previousHeight = useRef<number | null>(null);
  const animations = useRef<Animation[]>([]);

  useLayoutEffect(() => {
    const fromHeight = previousHeight.current;
    previousHeight.current = null;
    const container = containerRef.current;
    const section = sectionRef.current;
    if (fromHeight === null || !container || !section ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof container.animate !== "function") return;

    const toHeight = container.getBoundingClientRect().height;
    const options = { duration: 220, easing: "cubic-bezier(0.2, 0, 0, 1)" };
    animations.current = [
      container.animate([
        { height: `${fromHeight}px`, overflow: "clip" },
        { height: `${toHeight}px`, overflow: "clip" },
      ], options),
      section.animate([
        { opacity: 0.45, transform: `translateY(${step === "password" ? 6 : -6}px)` },
        { opacity: 1, transform: "translateY(0)" },
      ], options),
    ];

    return () => {
      animations.current.forEach(animation => animation.cancel());
      animations.current = [];
    };
  }, [step]);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  function changeStep(next: Step) {
    if (next === step) return;
    previousHeight.current = containerRef.current?.getBoundingClientRect().height ?? null;
    animations.current.forEach(animation => animation.cancel());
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
    <div ref={containerRef} className="mx-auto flex w-full max-w-[400px] min-w-0 flex-col gap-5">
      <section ref={sectionRef} aria-labelledby="login-heading" className="w-full shrink-0 py-4 sm:py-6">
        <header className="flex flex-col items-center gap-3 text-center">
          <Image src="/login/crea.svg" alt="Creative Universe" width={24} height={26} unoptimized />
          <h1 id="login-heading" className={`mt-3 ${style({ font: "title-lg", fontWeight: "bold", color: "gray-900" })}`}>
            {isPassword ? "Masukkan kata sandi" : "Masuk"}
          </h1>
          {!isPassword && (
            <p className={style({ font: "ui-sm", color: "gray-700" })}>
              Gunakan akun PastiSukses Anda.
            </p>
          )}
        </header>
        <form noValidate onSubmit={submit} className="mt-8 flex flex-col gap-4">
          {isPassword ? (
            <>
              <TextField key="selected-username" label="Username" name="username" autoComplete="username" size="M" value={username} isDisabled styles={style({ width: "full" })} />
              <TextField key="password" label="Kata sandi" aria-label="Kata sandi (wajib)" name="password" type={visible ? "text" : "password"} autoComplete="current-password" autoFocus={hasMoved} size="M" isDisabled={pending} isInvalid={!!error} errorMessage={error} value={password} onChange={value => {setPassword(value); setError(""); setNotice("");}} styles={style({ width: "full" })} />
              <Checkbox size="M" isSelected={visible} onChange={setVisible} isDisabled={pending}>Tampilkan kata sandi</Checkbox>
            </>
          ) : (
            <>
              <TextField key="username" label="Username" aria-label="Username (wajib)" name="username" autoComplete="username" spellCheck="false" autoFocus={hasMoved} size="M" isInvalid={!!error} errorMessage={error} value={username} onChange={value => {setUsername(value); setError("");}} styles={style({ width: "full" })} />
            </>
          )}
          <Button type="submit" variant="primary" fillStyle="fill" size="M" isPending={pending} styles={style({ width: "full", marginTop: 8 })}>
            {isPassword ? "Masuk" : "Berikutnya"}
          </Button>
          {isPassword && (
            <Button type="button" variant="secondary" fillStyle="outline" size="M" isDisabled={pending} onPress={() => changeStep("username")} styles={style({ width: "full" })}>
              Kembali
            </Button>
          )}
          {notice && <p role="status" className={style({ font: "detail-sm", color: "gray-700" })}>{notice}</p>}
        </form>
        <div className="mt-6 flex flex-col gap-6">
          <Divider size="S" />
          <p className={`text-center ${style({ font: "ui-sm", color: "gray-700" })}`}>
            Mengalami kesulitan?{" "}<LoginSupport />
          </p>
        </div>
      </section>
    </div>
  );
}
