import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Step } from "./login.types";
import { useStepTransition } from "./useStepTransition";

export function useLoginForm() {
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
  const { containerRef, sectionRef, captureTransition } = useStepTransition(step);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  function changeStep(next: Step) {
    if (next === step) return;
    captureTransition();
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

  function updateUsername(value: string) {
    setUsername(value);
    setError("");
  }

  function updatePassword(value: string) {
    setPassword(value);
    setError("");
    setNotice("");
  }

  return { isPassword, username, password, visible, error, notice, pending, hasMoved, containerRef, sectionRef, updateUsername, updatePassword, setVisible, changeStep, submit };
}
