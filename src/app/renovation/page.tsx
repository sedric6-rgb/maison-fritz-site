import type { Metadata } from "next";
import { ServicePage } from "@/components/Blocks";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = { title: SERVICES.renovation.project, description: SERVICES.renovation.description };
export default function Page() { return <ServicePage id="renovation" />; }
