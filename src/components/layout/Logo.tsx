import { launchpad } from "@/config/brand";
import { LaunchpadMark, MartiansMark } from "@/components/brand/BrandMarks";

/**
 * Brand lockup: animated mark + wordmark.
 * Launchpad pages get the Pixel Head M with its live flame; everything else
 * gets the Martians Mission Bot.
 */
export function Logo({
  name = "Martians",
  size = 34,
  className,
}: {
  name?: string;
  size?: number;
  className?: string;
}) {
  const isLaunchpad = name === launchpad.name;
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      {isLaunchpad ? (
        <LaunchpadMark size={size} />
      ) : (
        <MartiansMark size={Math.round(size * 1.15)} />
      )}
      <span className="font-brand text-lg leading-[1.1] font-bold tracking-[-0.01em] sm:text-xl">
        {name}
      </span>
    </span>
  );
}
