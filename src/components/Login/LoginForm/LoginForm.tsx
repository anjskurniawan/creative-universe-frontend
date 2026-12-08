"use client";

import { Button } from "@react-spectrum/s2/Button";
import { Divider } from "@react-spectrum/s2/Divider";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import LoginHeader from "./LoginHeader";
import UsernameStep from "./UsernameStep";
import PasswordStep from "./PasswordStep";
import LoginSupport from "./LoginSupport";
import { useLoginForm } from "./useLoginForm";

export default function LoginForm() {
  const {
    isPassword,
    username,
    password,
    visible,
    error,
    notice,
    pending,
    hasMoved,
    containerRef,
    sectionRef,
    updateUsername,
    updatePassword,
    setVisible,
    changeStep,
    submit
  } = useLoginForm();

  return (
    <div
      ref={containerRef}
      className="mx-auto flex w-full max-w-[400px] min-w-0 flex-col gap-5"
    >
      <section
        ref={sectionRef}
        aria-labelledby="login-heading"
        className="w-full shrink-0 py-4 sm:py-6"
      >
        <LoginHeader isPassword={isPassword} />

        <form noValidate onSubmit={submit} className="mt-8 flex flex-col gap-4">
          {isPassword ? (
            <PasswordStep
              username={username}
              password={password}
              visible={visible}
              pending={pending}
              error={error}
              hasMoved={hasMoved}
              onPasswordChange={updatePassword}
              onVisibilityChange={setVisible}
            />
          ) : (
            <UsernameStep
              username={username}
              error={error}
              hasMoved={hasMoved}
              onUsernameChange={updateUsername}
            />
          )}

          <Button
            type="submit"
            variant="primary"
            fillStyle="fill"
            size="M"
            isPending={pending}
            styles={style({ width: "full", marginTop: 8 })}
          >
            {isPassword ? "Masuk" : "Berikutnya"}
          </Button>

          {isPassword && (
            <Button
              type="button"
              variant="secondary"
              fillStyle="outline"
              size="M"
              isDisabled={pending}
              onPress={() => changeStep("username")}
              styles={style({ width: "full" })}
            >
              Kembali
            </Button>
          )}

          {notice &&
            <p
              role="status"
              className={style({ font: "detail-sm", color: "gray-700" })}
            >
              {notice}
            </p>
          }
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
