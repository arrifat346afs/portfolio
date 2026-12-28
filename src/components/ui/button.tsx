import { Root as Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { cn } from "../../lib/utils";

const buttonVariants = cva("ui-button", {
  variants: {
    variant: {
      default: "ui-button--primary",
      outline: "ui-button--outline",
      ghost: "ui-button--ghost",
      link: "ui-button--link",
    },
    size: {
      default: null,
      sm: "ui-button--sm",
      lg: "ui-button--lg",
      icon: "ui-button--icon",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
});

type ButtonProps = VariantProps<typeof buttonVariants> &
  (
    | (ComponentPropsWithRef<"button"> & { asChild?: false; loading?: boolean })
    | (ComponentPropsWithRef<typeof Slot> & {
        asChild: true;
        children: ReactElement;
        disabled?: never;
        loading?: never;
      })
  );

function Button({ className, variant, size, ...control }: ButtonProps) {
  const props = {
    "data-slot": "button",
    "data-variant": variant ?? "default",
    "data-size": size ?? "default",
    className: cn(
      buttonVariants({
        variant: variant ?? "default",
        size: size ?? "default",
      }),
      className,
    ),
  };

  if (control.asChild) {
    const { asChild: _asChild, ...slot } = control;
    return <Slot {...slot} {...props} />;
  }

  const {
    asChild: _asChild,
    type = "button",
    loading,
    disabled,
    ...native
  } = control;
  return (
    <button
      {...native}
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || native["aria-busy"]}
    />
  );
}

export { Button };
