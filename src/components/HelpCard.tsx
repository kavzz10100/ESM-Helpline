import Image from "next/image";
import Link from "next/link";

/** Last tile in the service grid. Same structure as ServiceCard so rows line up. */
export default function HelpCard() {
  return (
    <li className="flex h-full flex-col overflow-hidden rounded-[14px] border border-[#D8BC72]/70 bg-[#FAF6EB] shadow-card">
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
        <h3 className="font-heading text-xl font-bold text-[#183D2B]">
          Not sure where to start?
        </h3>
        <p className="mt-2.5 flex-1 text-sm sm:text-base leading-relaxed text-[#303A34]">
          Tell us what guidance you need. Response times are not guaranteed, and official authorities make all application decisions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 border-t border-[#D8BC72]/40 pt-4">
          <Link href="/request" className="btn btn-brass btn-sm inline-flex font-bold">
            Request Assistance
          </Link>
          <Link href="/contact" className="btn btn-outline btn-sm inline-flex font-bold">
            Contact Us
          </Link>
        </div>
      </div>
    </li>
  );
}
