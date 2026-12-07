"use client";

import { ActionButton } from "@react-spectrum/s2/ActionButton";
import { Dialog, DialogTrigger, Button, ButtonGroup, Heading, Content } from "@react-spectrum/s2/Dialog";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };

const information = [
  { title: "Bantuan & umpan balik", description: "Gunakan Laporkan Kendala Login untuk melaporkan masalah akses portal." },
  { title: "Ketentuan penggunaan", description: "Ketentuan penggunaan resmi belum tersedia pada prototipe ini." },
  { title: "Privasi & cookie", description: "Prototipe ini tidak mengirim atau menyimpan kredensial login. Informasi kebijakan resmi akan tersedia pada portal." },
  { title: "Pelajari selengkapnya", description: "Pada perangkat bersama, gunakan jendela penjelajahan privat dan tutup setelah selesai." },
];

function InformationDialog({ title, description }: (typeof information)[number]) {
  return (
    <DialogTrigger>
      <ActionButton isQuiet size="S">{title}</ActionButton>
      <Dialog size="S">
        {({ close }) => (
          <>
            <Heading slot="title">{title}</Heading>
            <Content><p>{description}</p></Content>
            <ButtonGroup><Button variant="primary" onPress={close}>Tutup</Button></ButtonGroup>
          </>
        )}
      </Dialog>
    </DialogTrigger>
  );
}

export default function LoginFooter() {
  return (
    <footer className="flex flex-col items-center gap-2">
      <div className="flex flex-wrap justify-center">
        {information.slice(0, 3).map(item => <InformationDialog key={item.title} {...item} />)}
      </div>
      <p className={`text-center ${style({ font: "detail", color: "gray-700" })}`}>Gunakan penjelajahan privat jika memakai perangkat bersama.</p>
      <InformationDialog {...information[3]} />
    </footer>
  );
}
