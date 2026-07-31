import { cookies } from "next/headers";

import {
  defaultLocale,
  isLocale,
  localeCookie,
  type Locale,
} from "@/lib/i18n/config";

export function getServerLocale(): Locale {
  const value = cookies().get(localeCookie)?.value;
  return isLocale(value) ? value : defaultLocale;
}
