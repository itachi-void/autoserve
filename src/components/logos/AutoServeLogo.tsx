import React from "react";

export type LogoVariant = "orbital" | "monolith" | "bay";

interface AutoServeLogoProps {
  variant?: LogoVariant;
  size?: number;
  showWordmark?: boolean;
  subtitle?: string;
  className?: string;
  lightMode?: boolean;
  badgeMode?: boolean;
}

/**
 * Official AutoServe Brand Mark — Modular Bay & Precision Wrench
 * Designed in Figma for the Atelier Cockpit & Day themes.
 */
export function LogoOrbital({
  size = 26,
  lightMode = false,
  badgeMode = false,
  className = "",
}: {
  size?: number;
  lightMode?: boolean;
  badgeMode?: boolean;
  className?: string;
}) {
  const primaryFill = badgeMode
    ? "currentColor"
    : lightMode
    ? "#203b47"
    : "#eeeae1";

  const accentColor = badgeMode
    ? lightMode
      ? "#287f98"
      : "#c85a17"
    : lightMode
    ? "#fa9c61"
    : "#fa9c61";

  const telemetryColor = badgeMode
    ? lightMode
      ? "#287f98"
      : "#7a7560"
    : lightMode
    ? "#287f98"
    : "#b6cec5";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block flex-shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Modular 6-segment hexagonal service bay & warehouse frame */}
      <path
        d="M88.8 128.5L250 35.5V77.5L125.2 149.5L88.8 128.5ZM262 35.5L423.2 128.5L386.8 149.5L262 77.5V35.5ZM429.2 138.9V325.1L392.8 304.1V159.9L429.2 138.9ZM82.8 325.1V138.9L119.2 159.9V304.1L82.8 325.1ZM423.2 335.5L336 385.8V343.8L386.8 314.5L423.2 335.5ZM88.8 335.5L176 385.8V343.8L125.2 314.5L88.8 335.5Z"
        fill={primaryFill}
      />
      {/* Front-facing automotive fascia */}
      <path
        d="M205 135H307C314 135 319 138 322 144L337 174L350 172C355 172 358 174 358 178C358 182 354 184 348 184H342C351 190 356 200 356 211V238C356 243 353 246 348 246H324C319 246 316 243 316 238V231H196V238C196 243 193 246 188 246H164C159 246 156 243 156 238V211C156 200 161 190 170 184H164C158 184 154 182 154 178C154 174 157 172 162 172L175 174L190 144C193 138 198 135 205 135ZM209 147H303C307 147 310 149 312 153L325 178H187L200 153C202 149 205 147 209 147ZM170 198L206 205C208 206 209 209 207 211L201 215L172 211C169 210 168 207 168 202C168 199 169 198 170 198ZM342 198L306 205C304 206 303 209 305 211L311 215L340 211C343 210 344 207 344 202C344 199 343 198 342 198Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill={primaryFill}
      />
      {/* Precision open-end torque wrench */}
      <path
        d="M209 258C194 273 189 296 196 318C202 336 215 349 230 355V468C230 474 234 478 240 478H272C278 478 282 474 282 468V355C297 349 310 336 316 318C323 296 318 273 303 258H296V314L256 338L216 314V258H209Z"
        fill={primaryFill}
      />
      {/* Copper hex bolt / spare-part core */}
      <path
        d="M256 262L283.7 278V310L256 326L228.3 310V278L256 262Z"
        fill={accentColor}
      />
      {/* Connected diagnostic telemetry slot */}
      <path
        d="M256 384C260 384 263 387 263 391V443C263 447 260 450 256 450C252 450 249 447 249 443V391C249 387 252 384 256 384Z"
        fill={telemetryColor}
      />
    </svg>
  );
}

export default function AutoServeLogo({
  size = 28,
  showWordmark = false,
  subtitle = "WORKSHOP OS",
  className = "",
  lightMode = false,
  badgeMode = false,
}: AutoServeLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`} dir="ltr">
      <LogoOrbital size={size} lightMode={lightMode} badgeMode={badgeMode} />
      {showWordmark && (
        <div className="flex flex-col text-left">
          <div
            className="text-[25px] font-medium tracking-[-1px] leading-none"
            style={{
              fontFamily: "'Outfit', sans-serif",
              color: lightMode ? "#203b47" : "#eeeae1",
            }}
          >
            auto
            <span
              className="font-light"
              style={{ color: lightMode ? "#556e78" : "#b4b69f" }}
            >
              serve
            </span>
          </div>
          {subtitle && (
            <small
              className="text-[8px] tracking-[2.8px] uppercase mt-1.5 block"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: lightMode ? "#556e78" : "#aaa99d",
              }}
            >
              {subtitle}
            </small>
          )}
        </div>
      )}
    </div>
  );
}
