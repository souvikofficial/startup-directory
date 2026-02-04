import { promises as fs } from "fs";
import path from "path";

import { Startup } from "@/types/startup";

const dataPath = path.join(process.cwd(), "data", "startups.json");

export async function getStartups(): Promise<Startup[]> {
  const file = await fs.readFile(dataPath, "utf8");
  return JSON.parse(file) as Startup[];
}

export async function getStartupById(id: string): Promise<Startup | undefined> {
  const startups = await getStartups();
  return startups.find((startup) => startup.id === id);
}
