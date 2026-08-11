import { assetPath } from "@/lib/site-config";

export function Wordmark({
  name,
  shortName,
  logoSrc,
  size = "md",
}: {
  name: string;
  shortName?: string;
  logoSrc?: string;
  size?: "sm" | "md" | "lg";
}) {
  const display = shortName ?? name;

  const sizeClasses = {
    sm: "h-16 px-4 text-lg",
    md: "h-24 px-6 text-2xl",
    lg: "h-32 px-8 text-3xl",
  }[size];

  return (
    <div
      className={`relative flex w-full items-center justify-center border border-ink-200 bg-paper-light ${sizeClasses}`}
    >
      <span className="pointer-events-none absolute left-2 top-2 h-2 w-2 border-l border-t border-sand-400" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 border-b border-r border-sand-400" />
      {logoSrc ? (
        <img
          src={assetPath(logoSrc)}
          alt={`${name} logo`}
          className="max-h-[70%] max-w-[80%] object-contain"
        />
      ) : (
        <span className="text-center font-display font-medium leading-snug text-ink-800">
          {display}
        </span>
      )}
    </div>
  );
}
