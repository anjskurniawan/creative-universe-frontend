import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import LoginForm from "./LoginForm";
import LoginFooter from "./LoginFooter";

import LoginArtwork from "./LoginArtwork";

export default function Login() {
  return (
    <div lang="id" className={`flex min-h-dvh flex-1 flex-col ${style({ backgroundColor: "base" })}`}>
      <main className="flex flex-1 items-center justify-center px-6 py-8 xl:px-8">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-8 lg:grid-cols-[minmax(0,584px)_minmax(0,440px)] lg:justify-center lg:gap-16 xl:gap-24">
          <LoginArtwork />
          <LoginForm />
        </div>
      </main>
      <LoginFooter />
    </div>
  );
}
