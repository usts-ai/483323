import React from "react";

type Props = Record<string, unknown> & { children?: React.ReactNode };

const tags = new Set([
  "div",
  "span",
  "header",
  "section",
  "button",
  "svg",
  "path",
  "circle",
  "footer",
  "main",
  "article",
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "a",
  "ul",
  "li",
]);

const strip = new Set([
  "initial",
  "animate",
  "exit",
  "transition",
  "whileHover",
  "whileTap",
  "whileInView",
  "viewport",
  "layout",
  "layoutId",
]);

function createMotion(tag: string) {
  return React.forwardRef<HTMLElement, Props>(function MotionMock(
    props,
    ref
  ) {
    const { children, ...rest } = props;
    const domProps: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rest)) {
      if (!strip.has(k)) {
        domProps[k] = v;
      }
    }
    return React.createElement(
      tag,
      { ...domProps, ref } as never,
      children as React.ReactNode | undefined
    );
  });
}

const handler: ProxyHandler<object> = {
  get(_, prop: string) {
    const el = tags.has(prop) ? prop : "div";
    return createMotion(el);
  },
};

export const motion = new Proxy(
  {},
  handler
) as unknown as typeof import("framer-motion").motion;

export function AnimatePresence({
  children,
}: {
  children?: React.ReactNode;
}) {
  return React.createElement(React.Fragment, null, children);
}

function noopSub() {
  return () => {};
}

export function useScroll() {
  return {
    scrollYProgress: {
      get: () => 0,
      on: noopSub,
      onChange: noopSub,
    },
  };
}

export function useTransform(
  _progress: unknown,
  _input: number[],
  output: (string | number)[]
) {
  const val = output[0];
  return {
    get: () => val,
    on: noopSub,
    onChange: noopSub,
  };
}

export function useSpring(src: { get: () => unknown }) {
  return {
    get: () => src.get(),
    on: noopSub,
    onChange: noopSub,
  };
}
