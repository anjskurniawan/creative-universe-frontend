import { useState } from "react";
import { FileTrigger } from "react-aria-components/FileTrigger";
import { AlertDialog } from "@react-spectrum/s2/AlertDialog";
import { Avatar } from "@react-spectrum/s2/Avatar";
import { Button } from "@react-spectrum/s2/Button";
import { DialogTrigger } from "@react-spectrum/s2/Dialog";
import { InlineAlert, Content, Heading } from "@react-spectrum/s2/InlineAlert";
import { ToastQueue } from "@react-spectrum/s2/Toast";
import Camera from "@react-spectrum/s2/icons/Camera";
import { getAccountAvatar } from "@/providers/prototypeAccount";
import { mutedText, sectionTitle, surface } from "./account.styles";

const photoTypes = ["image/jpeg", "image/png", "image/webp"];

function readPhoto(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

interface PhotoEditorProps {
  name: string;
  source: string | null;
  onSave: (source: string | null) => void;
}

export default function PhotoEditor({ name, source, onSave }: PhotoEditorProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isReading, setReading] = useState(false);

  async function selectPhoto(files: FileList | null) {
    const file = files?.[0];
    if (!file) return;

    setError("");
    if (!photoTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setError("Pilih foto JPEG, PNG, atau WebP dengan ukuran maksimal 5 MiB.");
      return;
    }

    setReading(true);
    try {
      const data = await readPhoto(file);
      const image = new Image();
      image.src = data;
      await image.decode();
      setPreview(data);
    } catch {
      setError("Foto tidak dapat dibuka. Coba pilih file lain.");
    } finally {
      setReading(false);
    }
  }

  function savePhoto(value: string | null) {
    onSave(value);
    setPreview(null);
    setError("");
    ToastQueue.positive(value ? "Foto profil disimpan." : "Foto profil dihapus.");
  }

  return (
    <section aria-labelledby="photo-title" className={`border border-solid p-5 md:p-6 ${surface}`}>
      <h2 id="photo-title" className={sectionTitle}>Foto profil</h2>
      <div className="mt-4 flex flex-wrap items-center gap-4 md:gap-5">
        <Avatar src={getAccountAvatar(name, preview ?? source)} size={64} alt={preview ? "Pratinjau foto profil" : ""} />
        <div className="flex min-w-0 flex-col gap-2">
          <p className={mutedText}>{preview ? "Pratinjau foto baru" : "JPEG, PNG, atau WebP · Maksimal 5 MiB"}</p>
          <div className="flex flex-wrap gap-2">
            <FileTrigger acceptedFileTypes={photoTypes} onSelect={selectPhoto}>
              <Button variant="secondary" fillStyle="outline" isPending={isReading}><Camera /><span>Pilih foto</span></Button>
            </FileTrigger>
            {source && !preview && (
              <DialogTrigger>
                <Button variant="secondary" isDisabled={isReading}>Hapus foto</Button>
                <AlertDialog title="Hapus foto profil?" variant="destructive" cancelLabel="Batal" primaryActionLabel="Hapus foto" autoFocusButton="cancel" onPrimaryAction={() => savePhoto(null)}>
                  Avatar akan kembali menampilkan inisial nama Anda.
                </AlertDialog>
              </DialogTrigger>
            )}
            {preview && (
              <>
                <Button variant="secondary" isDisabled={isReading} onPress={() => { setPreview(null); setError(""); }}>Batal</Button>
                <Button variant="accent" isDisabled={isReading} onPress={() => savePhoto(preview)}>Simpan foto</Button>
              </>
            )}
          </div>
        </div>
      </div>
      {error && (
        <div className="mt-4">
          <InlineAlert variant="negative">
            <Heading>Foto belum dapat dipakai</Heading>
            <Content>{error}</Content>
          </InlineAlert>
        </div>
      )}
    </section>
  );
}
