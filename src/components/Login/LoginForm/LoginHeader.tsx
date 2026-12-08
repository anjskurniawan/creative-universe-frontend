import Image from "next/image";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

export default function LoginHeader({ isPassword }: { isPassword: boolean }) {
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <Image src="/login/crea.svg" alt="Creative Universe" width={24} height={26} unoptimized />
      <h1 id="login-heading" className={`cu-type-heading-l mt-3 ${style({ font: "title-lg", fontWeight: "bold", color: "gray-900" })}`}>
        {isPassword ? "Masukkan kata sandi" : "Masuk"}
      </h1>
      {!isPassword && (
        <p className={`cu-type-ui-label ${style({ font: "ui-sm", color: "gray-700" })}`}>
          Gunakan akun PastiSukses Anda.
        </p>
      )}
    </header>
  );
}
