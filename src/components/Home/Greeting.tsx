import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface GreetingProps {
  date: string;
  name: string;
  division: string;
}

export default function Greeting({ date, name, division }: GreetingProps) {
  return (
    <section aria-labelledby="home-greeting" className="flex min-w-0 flex-col gap-1">
      <p className={`mb-1 ${style({ font: "detail-sm", color: "gray-700" })}`}>{date}</p>
      <h1 id="home-greeting" className={style({ font: "heading-xl", fontSize: { default: "heading-xl", lg: "heading-2xl", "2xl": "heading-3xl" }, fontWeight: "medium", color: "gray-900" })}>Good Morning</h1>
      <p className={style({ font: "ui-sm", color: "gray-700" })}>
        <span className={style({ fontWeight: "medium", color: "gray-900" })}>{name}</span>
        {" - "}{division}
      </p>
    </section>
  );
}
