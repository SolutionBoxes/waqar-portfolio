import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment = align === "center" ? "text-center items-center mx-auto" : "text-left items-start";

  return (
    <Reveal>
      <div className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
        {eyebrow ? (
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-orange">
            {eyebrow}
          </span>
        ) : null}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy text-balance">
          {title}
        </h2>
        {description ? (
          <p className="text-base md:text-lg text-navy/70 text-balance">{description}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
