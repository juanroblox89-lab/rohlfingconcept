import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { serviciosPublicos, getServicio, servicioVisible } from "@/data/services";
import ServicioDetalleClient from "./ServicioDetalleClient";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return serviciosPublicos.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = servicioVisible(slug) ? getServicio(slug) : undefined;
  if (!s)
    return {
      title: "No encontrado | Rohlfing Concept",
      description: "El servicio que buscas no existe. Explora todos los servicios de Rohlfing Concept.",
    };
  return {
    title: `${s.nombre} — precios | Rohlfing Concept`,
    description: `${s.intro} Precios desde ${s.desde}.`,
    alternates: { canonical: `https://rohlfingconcept.com/servicios/${s.slug}` },
  };
}

export default async function ServicioPage({ params }: Props) {
  const { slug } = await params;
  const servicio = servicioVisible(slug) ? getServicio(slug) : undefined;
  if (!servicio) notFound();

  const otros = [
    ...serviciosPublicos.filter((s) => s.slug !== slug && s.grupo === servicio.grupo),
    ...serviciosPublicos.filter((s) => s.slug !== slug && s.grupo !== servicio.grupo),
  ].slice(0, 6);
  return <ServicioDetalleClient servicio={servicio} otros={otros} />;
}
