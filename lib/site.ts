export const site = {
  name: "Таулы Жолы",
  description:
    "Частный реабилитационный центр в 40 минутах от Алматы. Помощь при алкогольной и наркотической зависимости.",
  phoneEmergency: "+7 (727) 000-00-00",
  phoneEmergencyTel: "+77270000000",
  whatsapp: "https://wa.me/77270000000",
  telegram: "https://t.me/taulyzholy",
  email: "info@taulyzholy.kz",
  address: "Алматинская область, предгорья Заилийского Алатау (район Бутаковки)",
  licenseNumber: "№ XXXX / XX-XX-20XX",
  foundedYear: 2013,
  yearsExperience: 12,
  patientsCount: 2000,
  url: "https://taulyzholy.kz",
};

export const nav = [
  { href: "/about", label: "О центре" },
  {
    href: "/programs",
    label: "Программы",
    children: [
      { href: "/programs/detox", label: "Детоксикация" },
      { href: "/programs/rehabilitation", label: "Реабилитация" },
      { href: "/programs/family", label: "Семейная" },
      { href: "/programs/aftercare", label: "Постреабилитация" },
    ],
  },
  { href: "/methods", label: "Методика" },
  { href: "/team", label: "Команда" },
  { href: "/articles", label: "Статьи" },
  { href: "/prices", label: "Стоимость" },
  { href: "/gallery", label: "Галерея" },
  { href: "/contacts", label: "Контакты" },
];
