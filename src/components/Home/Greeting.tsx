import { style } from "@react-spectrum/s2/style" with { type: "macro" };

interface GreetingProps {
  date: string;
  name: string;
  division: string;
}

export default function Greeting({ date, name, division }: GreetingProps) {
  return (
    <section aria-labelledby="home-greeting" className="flex min-w-0 flex-col gap-4">
      <p className={style({ font: "detail-sm", color: "gray-700" })}>{date}</p>
      <div className="flex flex-col gap-1">
        <p className={style({ font: "ui", color: "gray-700" })}>Welcome Back</p>
        <h1 id="home-greeting" className={style({ font: "heading-xl", fontWeight: "medium", color: "gray-900" })}>Good Evening</h1>
      </div>
      <div className="flex flex-col gap-1">
        <p className={style({ font: "ui", fontWeight: "medium", color: "gray-900" })}>{name}</p>
        <p className={style({ font: "detail-sm", color: "gray-700" })}>{division}</p>
      </div>
    </section>
  );
}
