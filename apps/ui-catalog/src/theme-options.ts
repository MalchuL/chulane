/** Keep the catalog header, workspace appearance menu and palette commands in sync. */
import { Monitor, Moon, Orbit, Sun } from "lucide-react";

export const themeOptions = [
  { id: "system", label: "System", icon: Monitor },
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "cosmos", label: "Cosmos", icon: Orbit },
] as const;
