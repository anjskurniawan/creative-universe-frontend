import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import { useTheme } from "@/providers/ThemeProvider";
import { fieldWidth, mutedText, sectionTitle, surface } from "./account.styles";

export default function PreferencesSettings() {
  const { preference, setPreference } = useTheme();

  return (
    <section aria-labelledby="preferences-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
      <h2 id="preferences-title" className={sectionTitle}>Tampilan portal</h2>
      <p className={`mt-1 ${mutedText}`}>Pilih tema untuk tampilan Creative Universe.</p>
      <div className="mt-5 grid max-w-xl gap-5 sm:grid-cols-2">
        <Picker label="Tema" description="Auto mengikuti pengaturan perangkat." selectedKey={preference} styles={fieldWidth}
          onSelectionChange={key => {
            if ((key === "auto" || key === "dark" || key === "light") && key !== preference) {
              setPreference(key);
              ToastQueue.positive("Tema disimpan.");
            }
          }}>
          <PickerItem id="auto">Auto</PickerItem>
          <PickerItem id="light">Terang</PickerItem>
          <PickerItem id="dark">Gelap</PickerItem>
        </Picker>
        <Picker label="Bahasa" description="Bahasa yang tersedia untuk pengaturan akun." selectedKey="id" styles={fieldWidth}>
          <PickerItem id="id">Bahasa Indonesia</PickerItem>
        </Picker>
      </div>
    </section>
  );
}
