import { Checkbox } from "@react-spectrum/s2/Checkbox";
import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface PasswordStepProps {
  username: string;
  password: string;
  visible: boolean;
  pending: boolean;
  error: string;
  hasMoved: boolean;
  onPasswordChange: (value: string) => void;
  onVisibilityChange: (value: boolean) => void;
}

export default function PasswordStep({ username, password, visible, pending, error, hasMoved, onPasswordChange, onVisibilityChange }: PasswordStepProps) {
  return (
    <>
      <TextField key="selected-username" label="Username" name="username" autoComplete="username" size="M" value={username} isDisabled styles={style({ width: "full" })} />
      <TextField key="password" label="Kata sandi" aria-label="Kata sandi (wajib)" name="password" type={visible ? "text" : "password"} autoComplete="current-password" autoFocus={hasMoved} size="M" isDisabled={pending} isInvalid={!!error} errorMessage={error} value={password} onChange={onPasswordChange} styles={style({ width: "full" })} />
      <Checkbox size="M" isSelected={visible} onChange={onVisibilityChange} isDisabled={pending}>Tampilkan kata sandi</Checkbox>
    </>
  );
}
