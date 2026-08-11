export function SectionHeading({
  kicker,
  title,
  align = "left",
}: {
  kicker: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <p className="kicker">{kicker}</p>
      <h2 className="mt-2 font-display text-3xl text-ink-900 sm:text-4xl">{title}</h2>
      <div className={`rule mt-4 ${align === "center" ? "mx-auto" : ""}`} />
    </div>
  );
}
