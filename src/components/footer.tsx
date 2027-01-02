import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";

const CURRENT_YEAR = new Date().getFullYear();

const LINKS_EN = ["Features", "Templates", "Pricing", "Privacy Policy", "Terms of Service"];
const LINKS_FR = ["Fonctionnalités", "Modèles", "Tarifs", "Politique de Confidentialité", "Conditions de Service"];

const getLinkHref = (name: string) => {
  if (name === "Features" || name === "Fonctionnalités") return "/#features";
  if (name === "Templates" || name === "Modèles") return "/templates";
  if (name === "Pricing" || name === "Tarifs") return "/pricing";
  if (name === "Privacy Policy" || name === "Politique de Confidentialité") return "/privacy-policy";
  if (name === "Terms of Service" || name === "Conditions de Service") return "/terms-of-service";
  return "/";
};

export function Footer() {
  const router = useRouter();
  const { language } = useLanguage();

  const handleStartDesigning = (e: React.MouseEvent) => {
    e.preventDefault();
    router.push("/templates"); // Redirect to templates first
  };

  const links = language === "fr" ? LINKS_FR : LINKS_EN;

  return (
    <footer className="pb-12 px-4 sm:px-8 pt-14 sm:pt-20 bg-[#FBF9F6] border-t border-[#D4C4B7]">
      <div className="container flex flex-col mx-auto">
        <div className="flex !w-full py-10 sm:py-16 mb-10 sm:mb-12 flex-col justify-center !items-center bg-[#F0EBE1] border border-[#D4C4B7] max-w-6xl mx-auto rounded-[2px] p-5 sm:p-6 text-center">
          <h3
            className="text-2xl sm:text-3xl md:text-4xl text-[#2A2726] font-serif font-bold tracking-normal mb-3 sm:mb-4"
          >
            {language === "fr" ? "Concevez votre faire-part de mariage sur-mesure dès aujourd'hui" : "Design Your Bespoke Wedding Invitation Today"}
          </h3>
          <p
            className="text-[#7A7571] md:w-7/12 text-center mb-6 sm:mb-8 font-sans text-sm sm:text-base max-w-xl"
          >
            {language === "fr" 
              ? "Créez une expérience numérique 3D immersive et inoubliable pour vos invités avec de magnifiques animations et des mises à jour RSVP en direct." 
              : "Craft an unforgettable, immersive 3D digital experience for your guests with beautiful animations and live RSVP updates."}
          </p>
          <div className="flex w-full md:w-fit justify-center">
            <button 
              onClick={handleStartDesigning}
              className="bg-[#D4A574] text-[#FBF9F6] px-8 py-3 rounded-full font-sans font-medium hover:bg-[#C29260] transition-all normal-case cursor-pointer border-0"
            >
              {language === "fr" ? "Commencer la création" : "Start Designing"}
            </button>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center !justify-between gap-6">
          <Link
            href="/"
            className="text-xl font-serif font-bold tracking-widest text-[#2A2726] uppercase"
          >
            LUXURY INVITATION
          </Link>
          <ul className="flex flex-wrap justify-center my-4 md:my-0 items-center gap-6">
            {links.map((link, index) => (
              <li key={index}>
                <Link
                  href={getLinkHref(link)}
                  className="font-sans font-medium text-[#7A7571] hover:text-[#2A2726] transition-colors text-sm"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex w-fit justify-center gap-2">
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="text-[#2A2726] hover:text-[#7A7571] p-1.5 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-[#2A2726] hover:text-[#7A7571] p-1.5 transition-colors"
            >
              <svg className="w-4 h-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="1.9" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
              className="text-[#2A2726] hover:text-[#7A7571] p-1.5 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a10 10 0 0 0-3.64 19.31c-.05-.83-.09-2.1.02-3 .1-.82.66-5.2.66-5.2s-.17-.34-.17-.84c0-.79.46-1.38 1.03-1.38.48 0 .72.36.72.8 0 .49-.31 1.22-.47 1.9-.14.57.28 1.03.84 1.03 1.01 0 1.78-1.06 1.78-2.6 0-1.36-.98-2.31-2.37-2.31-1.62 0-2.57 1.21-2.57 2.46 0 .49.19 1.01.42 1.29a.17.17 0 0 1 .04.16c-.04.18-.14.57-.16.65-.03.11-.09.13-.2.08-.75-.35-1.22-1.45-1.22-2.33 0-1.9 1.38-3.64 3.98-3.64 2.09 0 3.71 1.49 3.71 3.48 0 2.08-1.31 3.75-3.13 3.75-.61 0-1.18-.32-1.38-.69l-.38 1.44c-.14.53-.51 1.19-.76 1.6A10 10 0 1 0 12 2Z" />
              </svg>
            </a>
          </div>
        </div>
        <p
          className="text-center mt-12 font-sans text-xs text-[#7A7571]"
        >
          &copy; {CURRENT_YEAR} LUXURY Invitation. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
