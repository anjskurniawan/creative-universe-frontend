import { bodyText, mutedText } from "./account.styles";

export default function AccountDetails({ items }: { items: readonly (readonly [string, string | null])[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className={mutedText}>{label}</dt>
          <dd className={`ms-0 mt-1 wrap-anywhere ${bodyText}`}>{value ?? "Belum tersedia"}</dd>
        </div>
      ))}
    </dl>
  );
}
