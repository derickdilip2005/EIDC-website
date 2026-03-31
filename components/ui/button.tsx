import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        secondary: "bg-muted text-foreground hover:bg-muted/80",
        outline:
          "border border-border bg-background hover:bg-muted hover:text-foreground",
        ghost: "hover:bg-muted hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function ButtonArrowIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M5 12h12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AnimatedButtonContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <span className="pointer-events-none absolute left-4 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-foreground/15 transition-transform duration-300 group-hover:scale-[80]" />
      <span className="relative z-[1] inline-flex items-center justify-center gap-2">
        <span className="inline-flex items-center justify-center gap-2 transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {children}
        </span>
      </span>
      <span className="pointer-events-none absolute inset-0 z-[1] flex translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true">
        <span className="inline-flex items-center justify-center gap-2">{children}</span>
        <ButtonArrowIcon className="h-4 w-4" />
      </span>
    </>
  );
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, suppressHydrationWarning, ...props }, ref) => {
    const shouldAnimate = variant !== "link" && size !== "icon";
    const mergedClassName = cn(
      buttonVariants({ variant, size, className }),
      shouldAnimate && "group relative overflow-hidden",
    );

    if (asChild && React.isValidElement(children)) {
      const childProps = children.props as Record<string, unknown> & {
        className?: string;
        children?: React.ReactNode;
      };

      return React.cloneElement(
        children as React.ReactElement<Record<string, unknown>>,
        {
          ...props,
          className: cn(mergedClassName, childProps.className),
          suppressHydrationWarning: suppressHydrationWarning ?? true,
          children: shouldAnimate ? (
            <AnimatedButtonContent>{childProps.children}</AnimatedButtonContent>
          ) : (
            childProps.children
          ),
        },
      );
    }

    return (
      <button
        className={mergedClassName}
        ref={ref}
        suppressHydrationWarning={suppressHydrationWarning ?? true}
        {...props}
      >
        {shouldAnimate ? <AnimatedButtonContent>{children}</AnimatedButtonContent> : children}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
