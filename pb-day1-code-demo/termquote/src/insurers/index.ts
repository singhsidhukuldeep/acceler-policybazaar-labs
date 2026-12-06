import type { InsurerAdapter } from "../types";
import { kavach } from "./kavach";
import { nivaran } from "./nivaran";
import { suraksha } from "./suraksha";

// Insurers we ask for a quote. Add new ones here.
export const insurers: InsurerAdapter[] = [suraksha, kavach, nivaran];
