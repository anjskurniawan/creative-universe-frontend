import { TextField } from "@react-spectrum/s2/TextField";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface UsernameStepProps {
  username: string;
  error: string;
  hasMoved: boolean;
  onUsernameChange: (value: string) => void;
}

export default function UsernameStep({ username, error, hasMoved, onUsernameChange }: UsernameStepProps) {
  return (
    <TextField key="username" label="Username" aria-label="Username (wajib)" name="username" autoComplete="username" spellCheck="false" autoFocus={hasMoved} size="M" isInvalid={!!error} errorMessage={error} value={username} onChange={onUsernameChange} styles={style({ width: "full" })} />
  );
}
