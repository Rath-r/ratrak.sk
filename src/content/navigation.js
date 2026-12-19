export function navigation(lang, pathname) {
  const sk = lang === "sk";
  const email = "info@ratrak.sk";
  const home = "/" + lang;
  const page = pathname.replace(/^\/(sk|en)(?=\/|$)/, "").replace(/\/$/, "");
  return {
    primary: sk ? "Hlavná navigácia" : "Main navigation",
    menu: sk ? "Menu Ratrak" : "Ratrak menu",
    close: sk ? "Zavrieť menu" : "Close menu",
    email,
    home: { key: "H", label: sk ? "Domov" : "Home", href: home },
    language: sk ? "Jazyk" : "Language",
    languages: [
      { code: "sk", name: "Slovenčina", href: "/sk" + page },
      { code: "en", name: "English", href: "/en" + page },
    ],
    links: [
      { key: "W", label: "Studio", href: home + "/studio" },
      { key: "P", label: "Lab", href: home + "/lab" },
      { key: "B", label: "Beyond the code", href: home + "/beyond-the-code" },
      { key: "A", label: sk ? "O mne" : "About", href: home + "/#about" },
      { label: sk ? "Kontakt" : "Contact", href: "mailto:" + email },
    ],
  };
}
