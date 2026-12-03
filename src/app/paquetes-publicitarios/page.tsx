import type { Metadata } from "next";
import PaquetesClient from "./PaquetesClient";

export const metadata: Metadata = {
  title: "Paquetes publicitarios | Rohlfing Concept",
  description: "Paquetes de publicidad digital para impulsar tu marca en redes sociales.",
  alternates: { canonical: "https://rohlfingconcept.com/paquetes-publicitarios" },
};

export default function PaquetesPublicitarios() {
  return <PaquetesClient />;
}
