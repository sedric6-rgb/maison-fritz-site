import type { Metadata } from "next";
import { ServicePage } from "@/components/Blocks";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = { title: SERVICES.vefa.project, description: SERVICES.vefa.description };
export default function Page() { return <ServicePage id="vefa" />; }
