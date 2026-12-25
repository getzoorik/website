import type { JSX } from "react";

import { AwsMark, AzureMark, LinuxMark, WindowsMark } from "@/components/brand/cloud-marks";
import type { Platform } from "@/content/products";

/**
 * A platform's mark as it sits in a "Runs on" chip: no class on Azure or
 * Windows, `aws` on the smile, `tux` on the penguin, which the sheet sizes and
 * inks from there (`.chip svg.aws`). A surface that frames a mark differently
 * draws it from `cloud-marks` itself.
 */
export interface PlatformMarkProps {
  readonly platform: Platform;
  /** Azure's gradient ids must be unique in the document; see `AzureMark`. */
  readonly idSuffix: string;
}

export function PlatformMark({ platform, idSuffix }: PlatformMarkProps): JSX.Element {
  switch (platform) {
    case "azure":
    case "aks":
      return <AzureMark idSuffix={idSuffix} />;
    case "aws":
      return <AwsMark className="aws" />;
    case "windows":
      return <WindowsMark />;
    case "linux":
      return <LinuxMark className="tux" />;
  }
}
