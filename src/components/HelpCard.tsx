import Image from "next/image";
import Link from "next/link";

/** Last tile in the service grid. Same structure as ServiceCard so rows line up. */
export default function HelpCard() {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-dashed border-brass-600/60 bg-brass-50">
      {/* Image container matching adjacent cards */}
      <div className="relative aspect-[2/1] w-full overflow-hidden sm:aspect-[16/9] bg-brass-100">
        <Image
          src="/contact.png"
          alt="Helpline volunteer desk assistance for Indian veterans and families"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-serif font-semibold text-gray-900">
          Not sure where to start?
        </h3>
        <p className="mt-2 flex-1 text-sm sm:text-base leading-relaxed text-gray-600">
          Tell us what guidance you need. Response times are not guaranteed, and official authorities make all application decisions.
        </p>
        <div className="mt-6 border-t border-brass-300/70 pt-5">
          <Link href="/contact" className="btn btn-brass btn-sm inline-block">
            Contact us
          </Link>
        </div>
      </div>
    </li>
  );
}