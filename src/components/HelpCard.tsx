import Image from "next/image";
import Link from "next/link";

/** Last tile in the service grid. Same structure as ServiceCard so rows line up. */
export default function HelpCard() {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-[#D5B66A]/60 bg-[#FAF6EB]">
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF2EA]">
        <Image
          src="/banners/login-veteran.webp"
          alt="Indian Armed Forces veteran and family reviewing welfare guidance documents with a volunteer"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-[#202A24]">
          Not sure where to start?
        </h3>
        <p className="mt-2.5 flex-1 text-sm sm:text-base leading-relaxed text-[#4B574E]">
          Tell us what guidance you need. Response times are not guaranteed, and official authorities make all application decisions.
        </p>
        <div className="mt-6 border-t border-[#D5B66A]/40 pt-4">
          <Link href="/contact" className="btn btn-brass btn-sm inline-flex">
            Contact Us
          </Link>
        </div>
      </div>
    </li>
  );
}
