"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@react-spectrum/s2/Button";
import { Picker, PickerItem } from "@react-spectrum/s2/Picker";
import { TextField } from "@react-spectrum/s2/TextField";
import { TextArea } from "@react-spectrum/s2/TextArea";
import { style } from "@react-spectrum/s2/style" with { type: "macro" };
import HelpCircle from "@react-spectrum/s2/icons/HelpCircle";
import File from "@react-spectrum/s2/icons/File";
import Add from "@react-spectrum/s2/icons/Add";
import { NavigationItem } from "@/components/AppSideNav";
import { Layout } from "@/components/Layout";
import { SettingsSection } from "@/components/SettingsSection";
import { InformationList } from "@/components/InformationList";
import css from "./Support.module.css";

type View = "help" | "report" | "tickets";
type Ticket = { id: string; feature: string; summary: string; description: string; steps: string; attachment: string | null };
const features = ["Account", "Messages", "Notifications", "ODCS", "Creative Space", "Retail Store", "Form", "Lainnya"];
const full = style({ width: "full" });
const heading = style({ font: "heading-xl", color: "neutral" });
const body = style({ font: "body", color: "neutral" });
const subtle = style({ font: "body-sm", color: "neutral-subdued" });

export default function Support() {
  const [view, setView] = useState<View>("help");
  const [query, setQuery] = useState("");
  const [feature, setFeature] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [errors, setErrors] = useState({ feature: "", summary: "", description: "", attachment: "" });
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const fileId = useId();
  const selected = tickets.find(ticket => ticket.id === selectedId);
  const guideItems = [
    { title: "Pengaturan akun", description: "Kelola profil, keamanan, dan preferensi akun Anda.", href: "/account/settings" },
    { title: "Messages", description: "Buka percakapan dan temukan pesan Anda.", href: "/messages" },
    { title: "Notifikasi", description: "Lihat pembaruan dan pemberitahuan di portal.", href: "/notifications" },
  ].filter(item => `${item.title} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase()));

  function navigate(next: View) { setView(next); setSelectedId(null); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = { feature: features.includes(feature) ? "" : "Pilih fitur terkait.", summary: summary.trim() ? "" : "Isi ringkasan kendala.", description: description.trim() ? "" : "Jelaskan kendala yang Anda alami.", attachment: attachment && attachment.size > 20 * 1024 * 1024 ? "Ukuran lampiran maksimal 20 MiB." : "" };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    const ticket: Ticket = { id: `DEMO-${String(tickets.length + 1).padStart(3, "0")}`, feature, summary: summary.trim(), description: description.trim(), steps: steps.trim(), attachment: attachment?.name ?? null };
    setTickets(current => [ticket, ...current]);
    setFeature(""); setSummary(""); setDescription(""); setSteps(""); setAttachment(null);
    setSelectedId(ticket.id); setView("tickets");
  }
  const actions = <>
    <NavigationItem id="help" icon={<HelpCircle />} label="Panduan" href="/support" />
  </>;

  return <Layout key={view} variant="header-side" contentLayout="single" contentBackground="layer-1" sideNav={{
    label: "Navigasi bantuan", stateControl: "hamburger", selectedRoute: "/support", children: actions,
  }}>
    <div lang="id" className="w-full px-4 pb-12 pt-6 md:px-6 md:pb-16">
      <div className="flex flex-col gap-6 md:gap-8">
        <header><h1 className={heading}>Help &amp; support</h1><p className={`mt-2 ${body}`}>Temukan panduan, laporkan kendala, dan ikuti perkembangan tiket Anda.</p></header>
        <nav aria-label="Menu bantuan" className={css.navigation}>
          {([ ["help", "Panduan"], ["report", "Laporkan kendala"], ["tickets", "Tiket saya"] ] as const).map(([key, label]) => <Button key={key} variant={view === key ? "primary" : "secondary"} fillStyle={view === key ? "fill" : "outline"} onPress={() => navigate(key)}>{label}</Button>)}
        </nav>
        {view === "help" && <SettingsSection title="Panduan" description="Cari bantuan berdasarkan fitur atau topik sebelum membuat laporan.">
          <div className={css.contentWidth}><TextField label="Cari panduan" value={query} onChange={setQuery} placeholder="Cari fitur atau topik" styles={full} /></div>
          {guideItems.length ? <InformationList label="Panduan bantuan" items={guideItems.map(item => ({ id: item.href, label: item.title, value: item.description, action: <a className={css.link} href={item.href}>Buka</a> }))} /> : <p className={subtle}>Tidak ada panduan yang cocok. Coba kata kunci lain atau laporkan kendala.</p>}
          <div><Button variant="accent" onPress={() => navigate("report")}><Add />Laporkan kendala</Button></div>
        </SettingsSection>}
        {view === "report" && <SettingsSection title="Laporkan kendala" description="Berikan informasi yang membantu kami memahami masalah pada portal.">
          <form noValidate onSubmit={submit} className={css.form}>
            <p className={subtle}>Pratinjau: laporan dan lampiran belum dikirim ke tim bantuan.</p>
            <Picker label="Fitur terkait" placeholder="Pilih fitur" selectedKey={feature || null} onSelectionChange={key => { setFeature(String(key ?? "")); setErrors({ ...errors, feature: "" }); }} isRequired isInvalid={!!errors.feature} errorMessage={errors.feature} styles={full}>{features.map(item => <PickerItem id={item} key={item}>{item}</PickerItem>)}</Picker>
            <TextField label="Ringkasan" value={summary} onChange={value => { setSummary(value); setErrors({ ...errors, summary: "" }); }} isRequired isInvalid={!!errors.summary} errorMessage={errors.summary} maxLength={160} styles={full} />
            <TextArea label="Deskripsi" value={description} onChange={value => { setDescription(value); setErrors({ ...errors, description: "" }); }} isRequired isInvalid={!!errors.description} errorMessage={errors.description} styles={full} />
            <TextArea label="Langkah kejadian (opsional)" value={steps} onChange={setSteps} styles={full} />
            <div className={css.attachment}><label htmlFor={fileId}>Bukti (opsional)</label><input id={fileId} type="file" onChange={event => { setAttachment(event.target.files?.[0] ?? null); setErrors({ ...errors, attachment: "" }); }} aria-describedby={`${fileId}-hint`} /><p id={`${fileId}-hint`} className={subtle}>Satu lampiran, maksimal 20 MiB.</p>{errors.attachment && <p role="alert" className={css.error}>{errors.attachment}</p>}</div>
            <div><Button type="submit" variant="accent">Kirim laporan</Button></div>
          </form>
        </SettingsSection>}
        {view === "tickets" && <SettingsSection title={selected ? "Detail tiket" : "Tiket saya"} description={selected ? "Periksa ringkasan dan perkembangan laporan Anda." : "Lihat laporan yang Anda buat dan status penanganannya."}>
          {selected ? <><InformationList label="Detail tiket" items={[
            { id: "id", label: "Nomor tiket", value: selected.id }, { id: "summary", label: "Ringkasan", value: selected.summary }, { id: "feature", label: "Fitur", value: selected.feature }, { id: "status", label: "Status", value: "Masuk" }, { id: "assignee", label: "Penanggung jawab", value: "Belum ditugaskan" }, { id: "description", label: "Deskripsi", value: selected.description }, ...(selected.steps ? [{ id: "steps", label: "Langkah kejadian", value: selected.steps }] : []), ...(selected.attachment ? [{ id: "attachment", label: "Bukti", value: selected.attachment }] : []),
          ]} /><p className={subtle}>Tiket contoh ini tidak dikirim dan hanya tersedia selama halaman terbuka.</p><div><Button variant="secondary" onPress={() => setSelectedId(null)}>Kembali ke tiket saya</Button></div></> : tickets.length ? <InformationList label="Tiket saya" items={tickets.map(ticket => ({ id: ticket.id, label: ticket.id, value: <span>{ticket.summary} · Masuk</span>, action: <Button variant="secondary" fillStyle="outline" onPress={() => setSelectedId(ticket.id)}>Lihat detail</Button> }))} /> : <div className={css.empty}><File /><p className={body}>Belum ada tiket.</p><p className={subtle}>Laporan yang Anda buat akan muncul di sini.</p><Button variant="secondary" fillStyle="outline" onPress={() => navigate("report")}>Laporkan kendala</Button></div>}
        </SettingsSection>}
      </div>
    </div>
  </Layout>;
}
