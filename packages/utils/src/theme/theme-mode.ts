/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

export type TThemeMode = "light" | "dark";

/**
 * Light/dark mode of a next-themes theme name:
 * "dark", "dark-contrast", "solid-glass-dark" → "dark"; "light*" → "light"; "custom"/"system"/undefined → undefined.
 */
export function getThemeMode(theme: string | undefined | null): TThemeMode | undefined {
  if (!theme) return undefined;
  if (theme.includes("dark")) return "dark";
  if (theme.includes("light")) return "light";
  return undefined;
}
