import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface GreetingProps {
  date: string;
  name: string;
  division: string;
}

export default function Greeting({ date, name, division }: GreetingProps) {
  return (
    <section aria-labelledby="home-greeting" className="flex min-w-0 flex-col gap-4">
      <p className={style({ font: "detail", color: "gray-700" })}>{date}</p>
      <h1 id="home-greeting" className={style({ font: "heading-xl", fontWeight: "normal", color: "gray-900" })}>
        <span className="block">Welcome Back</span>
        <span className="block">Good Evening</span>
      </h1>
      <p className={style({ font: "body-sm", color: "gray-700" })}>{name} - {division}</p>
    </section>
  );
}
