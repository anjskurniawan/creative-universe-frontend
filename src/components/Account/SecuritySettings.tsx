import { useRouter } from "next/navigation";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { Badge } from "@react-spectrum/s2/Badge";
import { Button } from "@react-spectrum/s2/Button";
import { DialogTrigger } from "@react-spectrum/s2/Dialog";
import { Divider } from "@react-spectrum/s2/Divider";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import DeviceLaptop from "@react-spectrum/s2/icons/DeviceLaptop";
import DevicePhone from "@react-spectrum/s2/icons/DevicePhone";
import { usePrototypeAccount } from "@/providers/PrototypeAccountProvider";
import type { DeviceSession } from "@/providers/prototypeAccount";
import PasswordEditor from "./PasswordEditor";
import { mutedText, rowTitle, sectionTitle, surface } from "./account.styles";

const dateTime = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

const loginHistory = [
  { at: "2026-12-10T02:10:00Z", device: "MacBook Pro", success: true },
  { at: "2026-12-09T12:15:00Z", device: "iPhone", success: true },
  { at: "2026-12-08T04:05:00Z", device: null, success: false },
];

function DateStamp({ value }: { value: string }) {
  return <time dateTime={value}>{dateTime.format(new Date(value))} WIB</time>;
}

function DeviceRow({ device, onEnd }: { device: DeviceSession; onEnd: () => void }) {
  const Icon = device.kind === "mobile" ? DevicePhone : DeviceLaptop;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex shrink-0 pt-1"><Icon aria-hidden="true" /></div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className={rowTitle}>{device.device}</p>
            {device.current && <Badge variant="informative">Sesi saat ini</Badge>}
          </div>
          <p className={mutedText}>{device.browser}</p>
          <p className={mutedText}>Aktif <DateStamp value={device.activeAt} /></p>
        </div>
      </div>
      {!device.current && (
        <DialogTrigger>
          <Button variant="secondary" fillStyle="outline" aria-label={`Akhiri sesi ${device.device}`}>Akhiri sesi</Button>
          <AlertDialog title="Akhiri sesi perangkat?" variant="destructive" cancelLabel="Batal" primaryActionLabel="Akhiri sesi" autoFocusButton="cancel" onPrimaryAction={onEnd}>
            Untuk mengakses portal lagi di {device.device}, Anda perlu masuk kembali.
          </AlertDialog>
        </DialogTrigger>
      )}
    </div>
  );
}

export default function SecuritySettings() {
  const { account, updateAccount, changePassword } = usePrototypeAccount();
  const router = useRouter();

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <section aria-labelledby="password-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="password-title" className={sectionTitle}>Kata sandi</h2>
            <p className={`mt-1 ${mutedText}`}>
              {account.source === "Doran" ? "Perubahan kata sandi dilakukan melalui sistem Doran." : "Kelola kata sandi untuk akun Admin lokal."}
            </p>
          </div>
          {account.source === "Lokal" && <PasswordEditor onChange={changePassword} />}
        </div>
      </section>

      <section aria-labelledby="devices-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
        <h2 id="devices-title" className={sectionTitle}>Sesi perangkat</h2>
        <p className={`mt-1 ${mutedText}`}>{account.devices.length} dari 4 perangkat aktif</p>
        {account.devices.length ? (
          <>
            <ul className="mb-4 mt-2 list-none p-0">
              {account.devices.map((device, index) => (
                <li key={device.id}>
                  {index > 0 && <Divider size="S" />}
                  <DeviceRow device={device} onEnd={() => {
                    updateAccount({ devices: account.devices.filter(item => item.id !== device.id) });
                    ToastQueue.positive("Sesi perangkat diakhiri.");
                  }} />
                </li>
              ))}
            </ul>
            <DialogTrigger>
              <Button variant="negative" fillStyle="outline">Keluar dari semua perangkat</Button>
              <AlertDialog title="Keluar dari semua perangkat?" variant="destructive" cancelLabel="Batal" primaryActionLabel="Keluar" autoFocusButton="cancel"
                onPrimaryAction={() => {
                  updateAccount({ devices: [] });
                  router.replace("/login");
                }}>
                Semua sesi Creative Universe akan diakhiri, termasuk perangkat yang sedang Anda gunakan.
              </AlertDialog>
            </DialogTrigger>
          </>
        ) : <p className={`mt-4 ${mutedText}`}>Tidak ada sesi perangkat yang aktif.</p>}
      </section>

      <section aria-labelledby="history-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
        <h2 id="history-title" className={sectionTitle}>Riwayat login</h2>
        <p className={`mt-1 ${mutedText}`}>Aktivitas akun Anda selama 90 hari terakhir.</p>
        <ul className="mt-2 list-none p-0">
          {loginHistory.map((event, index) => (
            <li key={event.at}>
              {index > 0 && <Divider size="S" />}
              <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className={rowTitle}>{event.device ?? "Perangkat tidak diketahui"}</p>
                  <p className={mutedText}>{account.source} · <DateStamp value={event.at} /></p>
                </div>
                <Badge variant={event.success ? "positive" : "negative"}>{event.success ? "Berhasil" : "Gagal"}</Badge>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
