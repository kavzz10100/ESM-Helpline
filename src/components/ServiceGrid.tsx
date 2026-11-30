import { services } from "@/lib/services";
import ServiceCard from "./ServiceCard";
import HelpCard from "./HelpCard";

export default function ServiceGrid() {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {services.map((s) => <ServiceCard key={s.slug} s={s} />)}
      <HelpCard />
    </ul>
  );
}
