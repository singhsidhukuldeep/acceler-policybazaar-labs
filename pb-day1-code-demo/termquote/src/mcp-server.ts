// Exposes the quote engine as MCP tools, so Claude (or any MCP client) can call it.
//
// Connect it to Claude Code from the project folder:
//   claude mcp add --scope project termquote -- npx tsx src/mcp-server.ts

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { findLead, maskPan, maskPhone } from "./leads";
import { formatINR } from "./money";
import { compareQuotes } from "./quoteService";

const server = new McpServer({ name: "termquote", version: "1.0.0" });

server.registerTool(
  "get_quotes",
  {
    title: "Compare term insurance quotes",
    description:
      "Get annual term-insurance premiums from every insurer for one customer profile, " +
      "cheapest first, plus the insurers that declined and why.",
    inputSchema: {
      age: z.number().int().min(18).max(70).describe("Customer's age today"),
      smoker: z.boolean().describe("Whether the customer uses tobacco"),
      cover_rupees: z.number().int().positive().describe("Sum assured in rupees, e.g. 10000000 for ₹1 crore"),
      term_years: z.number().int().min(5).max(50).describe("Policy term in years"),
    },
  },
  async ({ age, smoker, cover_rupees, term_years }) => {
    const { quotes, rejections } = compareQuotes({ age, smoker, coverRupees: cover_rupees, termYears: term_years });
    const result = {
      quotes: quotes.map((q) => ({
        insurer: q.insurerName,
        plan: q.planName,
        annual_premium: formatINR(q.annualPremiumPaise),
        annual_premium_paise: q.annualPremiumPaise,
      })),
      not_eligible: rejections.map((r) => ({ insurer: r.insurerName, reason: r.reason })),
    };
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  },
);

server.registerTool(
  "find_lead",
  {
    title: "Look up a lead",
    description:
      "Look up a customer lead by id (for example L-1042). Returns what they want to buy and " +
      "their contact details with the phone number and PAN masked.",
    inputSchema: {
      lead_id: z.string().describe("Lead id, for example L-1042"),
    },
  },
  async ({ lead_id }) => {
    const lead = findLead(lead_id);
    if (!lead) {
      return { content: [{ type: "text", text: `No lead with id ${lead_id}.` }], isError: true };
    }
    const result = {
      id: lead.id,
      name: lead.name,
      phone: maskPhone(lead.phone),
      pan: maskPan(lead.pan),
      city: lead.city,
      status: lead.status,
      created_at: lead.createdAt,
      age: lead.age,
      smoker: lead.smoker,
      cover_rupees: lead.coverRupees,
      term_years: lead.termYears,
    };
    return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
  },
);

await server.connect(new StdioServerTransport());
