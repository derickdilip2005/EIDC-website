"use client";

import * as React from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

import { cn } from "@/lib/utils";

export type FluidDropdownOption = {
  value: string;
  label: string;
  color?: string;
  icon?: "incubation" | "events" | "partnerships" | "workshops" | "general" | "other";
};

function useClickAway(
  ref: React.RefObject<HTMLElement | null>,
  handler: (event: MouseEvent | TouchEvent) => void,
) {
  React.useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref.current || ref.current.contains(event.target as Node)) return;
      handler(event);
    };

    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [handler, ref]);
}

function ChevronDownIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function OptionIcon({
  name,
  className = "h-4 w-4",
}: {
  name: NonNullable<FluidDropdownOption["icon"]>;
  className?: string;
}) {
  if (name === "incubation") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2c2.8 2.2 4.6 6 4.2 10.2-.3 3.7-2.8 7.2-4.2 8.8-1.4-1.6-3.9-5.1-4.2-8.8C7.4 8 9.2 4.2 12 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12.5c-1.6 1-3 2.8-3.5 4.5 1.7-.5 3.5-1.9 4.5-3.5M14.5 12.5c1 1.6 2.8 3 4.5 3.5-.5-1.7-1.9-3.5-3.5-4.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 10.2a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (name === "events") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M7 3v3M17 3v3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M5 7h14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6.5 5h11A2.5 2.5 0 0 1 20 7.5v11A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-11A2.5 2.5 0 0 1 6.5 5Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M8 11h4M8 15h7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "partnerships") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M10 13.5 8.6 12a3 3 0 0 1 0-4.2l1.2-1.2a3 3 0 0 1 4.2 0l.6.6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 10.5 15.4 12a3 3 0 0 1 0 4.2l-1.2 1.2a3 3 0 0 1-4.2 0l-.6-.6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 12.5 14.5 12.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "workshops") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M14.7 6.2a4.5 4.5 0 0 0 3.1 5.7l-6.6 6.6a2 2 0 0 1-2.8 0l-2.9-2.9a2 2 0 0 1 0-2.8l6.6-6.6A4.5 4.5 0 0 0 14.7 6.2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M13 7 17 3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (name === "general") {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M6.5 6.5h11A3.5 3.5 0 0 1 21 10v4a3.5 3.5 0 0 1-3.5 3.5H11l-4.5 3v-3H6.5A3.5 3.5 0 0 1 3 14v-4A3.5 3.5 0 0 1 6.5 6.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 11h9"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 12h.01M12 12h.01M18 12h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function OptionBadge({ color, icon }: { color?: string; icon?: FluidDropdownOption["icon"] }) {
  return (
    <motion.span
      className="mr-2 inline-flex h-4 w-4 items-center justify-center rounded-md"
      style={{
        backgroundColor: color ? `${color}22` : "rgba(239,68,68,0.16)",
        color: color || "rgb(239 68 68)",
      }}
      initial={false}
      animate={{ scale: 1 }}
    >
      {icon ? (
        <OptionIcon name={icon} className="h-3.5 w-3.5" />
      ) : (
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: color || "rgb(239 68 68)" }}
        />
      )}
    </motion.span>
  );
}

export function FluidDropdown({
  id,
  name,
  options,
  placeholder = "Select an option",
  defaultValue = "",
  className,
  onValueChange,
}: {
  id?: string;
  name?: string;
  options: FluidDropdownOption[];
  placeholder?: string;
  defaultValue?: string;
  className?: string;
  onValueChange?: (value: string) => void;
}) {
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = React.useState(false);
  const [hoveredValue, setHoveredValue] = React.useState<string | null>(null);
  const [value, setValue] = React.useState(defaultValue);

  const selected = React.useMemo(
    () => options.find((o) => o.value === value) || null,
    [options, value],
  );

  useClickAway(dropdownRef, () => setIsOpen(false));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setIsOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div ref={dropdownRef} className={cn("relative w-full", className)}>
        {name ? <input type="hidden" name={name} value={value} /> : null}
        <button
          id={id}
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className={cn(
            "flex h-11 w-full items-center justify-between rounded-md border border-border bg-background px-3 py-2 text-base",
            "text-foreground placeholder:text-muted-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            "transition-colors",
            isOpen && "bg-muted/35",
          )}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <span className={cn("flex min-w-0 items-center", !selected && "text-muted-foreground")}>
            <OptionBadge color={selected?.color} icon={selected?.icon} />
            <span className="truncate">{selected ? selected.label : placeholder}</span>
          </span>
          <motion.span
            className="ml-3 inline-flex h-5 w-5 items-center justify-center text-muted-foreground"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDownIcon className="h-4 w-4" />
          </motion.span>
        </button>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 1, y: 0, height: 0 }}
              animate={{
                opacity: 1,
                y: 0,
                height: "auto",
                transition: { type: "spring", stiffness: 500, damping: 30, mass: 1 },
              }}
              exit={{
                opacity: 0,
                y: 0,
                height: 0,
                transition: { type: "spring", stiffness: 500, damping: 30, mass: 1 },
              }}
              className="absolute left-0 right-0 top-full z-50 mt-2"
              onKeyDown={handleKeyDown}
            >
              <motion.div
                className="w-full rounded-lg border border-border bg-background/95 p-1 shadow-lg backdrop-blur"
                initial={{ borderRadius: 8 }}
                animate={{ borderRadius: 12, transition: { duration: 0.2 } }}
                style={{ transformOrigin: "top" }}
              >
                <div className="relative py-2">
                  {options.map((option) => (
                    <motion.button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setValue(option.value);
                        setIsOpen(false);
                        onValueChange?.(option.value);
                      }}
                      onHoverStart={() => setHoveredValue(option.value)}
                      onHoverEnd={() => setHoveredValue(null)}
                      className={cn(
                        "relative flex w-full items-center overflow-hidden rounded-md px-4 py-2.5 text-sm",
                        "transition-colors duration-150 focus:outline-none",
                        selected?.value === option.value || hoveredValue === option.value
                          ? "text-foreground"
                          : "text-muted-foreground",
                      )}
                      whileTap={{ scale: 0.98 }}
                    >
                      {selected?.value === option.value || hoveredValue === option.value ? (
                        <motion.div
                          layoutId="fluid-dropdown-highlight"
                          className="absolute inset-x-1 inset-y-1 rounded-md bg-muted"
                          transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                        />
                      ) : null}
                      <span className="relative z-10 flex items-center">
                        <OptionBadge color={option.color} icon={option.icon} />
                        {option.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
