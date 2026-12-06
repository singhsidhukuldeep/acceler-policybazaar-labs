import { readFileSync } from "node:fs";
import { log } from "./log";
import type { Profile } from "./types";

// A customer who asked for a quote. The Profile fields are what they want to buy.
export interface Lead extends Profile {
  id: string;
  name: string;
  phone: string;
  pan: string;
  city: string;
  createdAt: string;
  status: "NEW" | "CALLED" | "QUOTED" | "CONVERTED";
}

const leads: Lead[] = JSON.parse(readFileSync(new URL("../data/leads.json", import.meta.url), "utf8"));

export function findLead(id: string): Lead | undefined {
  const lead = leads.find((l) => l.id === id);
  if (lead) {
    log("INFO", "lead.lookup", { id: lead.id, phone: lead.phone });
  } else {
    log("WARN", "lead.not_found", { id });
  }
  return lead;
}

export function listLeads(): Lead[] {
  return leads;
}

// maskPhone("9000001042") === "******1042"
export function maskPhone(phone: string): string {
  return "*".repeat(Math.max(0, phone.length - 4)) + phone.slice(-4);
}

// maskPan("ABCPK1234F") === "******234F"
export function maskPan(pan: string): string {
  return "*".repeat(Math.max(0, pan.length - 4)) + pan.slice(-4);
}
