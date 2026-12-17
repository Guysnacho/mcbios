"use client";

import { Portal } from "@ark-ui/react/portal";
import { Toast, Toaster as ArkToaster, createToaster } from "@ark-ui/react/toast";
import { X } from "lucide-react";

export const toaster = createToaster({
  placement: "bottom-end",
  pauseOnPageIdle: true,
});

const TONE: Record<string, string> = {
  error: "border-red-600",
  success: "border-green-600",
};

export const Toaster = () => (
  <Portal>
    <ArkToaster toaster={toaster}>
      {(toast) => (
        <Toast.Root
          className={`relative w-[min(24rem,calc(100vw-2rem))] rounded-md border border-l-4 bg-white p-4 pr-10 shadow-lg [height:var(--height)] [opacity:var(--opacity)] [scale:var(--scale)] [translate:var(--x)_var(--y)] [z-index:var(--z-index)] transition-all dark:bg-zinc-900 ${TONE[toast.type ?? ""] ?? ""}`}
        >
          <Toast.Title className="font-semibold">{toast.title}</Toast.Title>
          {toast.description && (
            <Toast.Description className="text-sm">
              {toast.description}
            </Toast.Description>
          )}
          <Toast.CloseTrigger
            aria-label="Dismiss"
            className="absolute top-2 right-2 cursor-pointer p-1"
          >
            <X className="size-4" />
          </Toast.CloseTrigger>
        </Toast.Root>
      )}
    </ArkToaster>
  </Portal>
);
