export function navigation(lang, pathname) {
  const sk = lang === "sk";
  const home = "/" + lang;
  const page = pathname.replace(/^\/(sk|en)(?=\/|$)/, "").replace(/\/$/, "");
  return {
    primary: sk ? "Hlavná navigácia" : "Main navigation",
    menu: sk ? "Menu Ratrak" : "Ratrak menu",
    close: sk ? "Zavrieť menu" : "Close menu",
    contact: sk ? "Kontakt" : "Contact",
    email: "info@ratrak.sk",
    language: sk ? "Jazyk" : "Language",
    languages: [
      { code: "sk", name: "Slovenčina", href: "/sk" + page },
      { code: "en", name: "English", href: "/en" + page },
    ],
    links: [
      { key: "H", label: sk ? "Domov" : "Home", href: home },
      { key: "A", label: sk ? "O mne" : "About", href: home + "/#about" },
      { key: "P", label: sk ? "Projekty" : "Projects", href: home + "/#projects" },
      { key: "W", label: sk ? "Weby" : "Websites", href: home + "/#websites" },
      { key: "T", label: sk ? "Výuka" : "Teaching", href: home + "/teaching" },
      { key: "L", label: "Logbook", href: home + "/logbook" },
    ],
  };
}
