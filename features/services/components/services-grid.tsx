import { services } from "../data"
import { ServiceCard } from "./service-card"

export function ServicesGrid() {
  const [featured, ...others] = services

  return (
    <div className="mt-20 grid gap-6 lg:grid-cols-4">
      <ServiceCard service={featured} featured />

      {others.map((service) => (
        <ServiceCard key={service.title} service={service} />
      ))}
    </div>
  )
}
