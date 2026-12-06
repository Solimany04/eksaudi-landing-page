import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * shadcn/ui Button with eksaudi variants (Brand Guidelines, Digital and UI):
 * primary wine with ivory text, secondary wine outline, accent honey with cocoa text.
 * Touch targets are at least 44 px.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-md border-2 border-transparent font-bold no-underline transition-colors outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-wine-pressed",
        outline:
          "border-wine bg-transparent text-wine hover:bg-wine hover:text-ivory dark:border-blush/70 dark:text-blush dark:hover:border-wine dark:hover:bg-wine dark:hover:text-ivory",
        honey: "bg-honey text-cocoa hover:bg-[#d4932b]",
        onWine: "border-ivory/60 bg-transparent text-ivory hover:border-ivory hover:bg-ivory/10",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "min-h-12 px-[22px] py-3 text-[17px]",
        sm: "min-h-11 px-4 py-2 text-[15px] [&_svg:not([class*='size-'])]:size-[18px]",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
