import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FaChevronDown, FaChevronRight, FaBars } from "react-icons/fa";

interface SubLink {
  title: string;
  href: string;
  subItems?: SubLink[];
}

interface LinkItem {
  title: string;
  href?: string;
  subItems?: SubLink[];
}

const menuItems: LinkItem[] = [
  {
    title: "Inicio",
    href: "/",
  },
  {
    title: "Acerca de",
    subItems: [
      { title: "Perfil del Dr. Lumban", href: "/perfil/" },
      { title: "Certificaciones", href: "/certificaciones/" },
      { title: "Instalaciones", href: "/instalaciones/" },
    ],
  },
  {
    title: "Padecimientos",
    subItems: [
      {
        title: "Oído",
        href: "/oido/",
        subItems: [
          { title: "Vértigo y Mareo", href: "/vertigo-mareo/" },
          { title: "Pérdida de Audición", href: "/perdida-audicion/" },
        ],
      },
      {
        title: "Nariz",
        href: "/nariz/",
        subItems: [
          { title: "Septoplastia", href: "/septoplastia/" },
          { title: "Sinusitis", href: "/sinusitis/" },
          { title: "Congestión Nasal", href: "/congestion-nasal/" },
          { title: "Obstrucción Nasal", href: "/obstruccion-nasal/" },
          { title: "Alergias", href: "/alergias/" },
        ],
      },
      {
        title: "Garganta",
        href: "/garganta/",
        subItems: [
          { title: "Problemas de la Garganta", href: "/problemas-garganta/" },
          { title: "Ronquidos", href: "/ronquidos/" },
          { title: "Apnea del Sueño", href: "/apnea-sueno/" },
          { title: "Trastornos de la Voz", href: "/trastornos-voz/" },
        ],
      },
      { title: "Otorrinopediatría", href: "/otorrinopediatria/" },
    ],
  },
  {
    title: "Procedimientos",
    subItems: [
      { title: "Endoscopia para Sinusitis", href: "/cirugia-endoscopica/" },
      { title: "Cirugía Antirronquido", href: "/cirugia-antirronquido/" },
      {
        title: "Cirugía Microscópica de Laringe",
        href: "/cirugia-microscopica/",
      },
    ],
  },
  {
    title: "Cosmética de Nariz",
    href: "/cosmetica-nariz/",
  },
  {
    title: "Contacto",
    href: "/contacto/",
  },
];

const Navbar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubMenu, setMobileSubMenu] = useState<string | null>(null);

  const toggleMenu = (title: string) => {
    setOpenMenu(openMenu === title ? null : title);
    // 🔹 Eliminamos el cierre automático de submenús
  };

  const toggleSubMenu = (title: string) => {
    setOpenSubMenu(openSubMenu === title ? null : title);
  };

  const toggleMobileSubMenu = (title: string) => {
    setMobileSubMenu(mobileSubMenu === title ? null : title);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="flex items-center space-x-2">
          <img
            src="/logo.png"
            alt="Logo Doctor Lumban"
            className="h-14 w-auto"
          />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          {menuItems.map((item) => (
            <div key={item.title} className="relative">
              {item.subItems ? (
                <button
                  onClick={() => toggleMenu(item.title)}
                  className="flex items-center text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  {item.title}
                  <FaChevronDown
                    className={`ml-1 transition-transform duration-200 ${
                      openMenu === item.title ? "rotate-180" : ""
                    }`}
                  />
                </button>
              ) : (
                <a
                  href={item.href}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  {item.title}
                </a>
              )}

              <AnimatePresence>
                {openMenu === item.title && item.subItems && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-xl shadow-lg overflow-visible z-10"
                  >
                    {item.subItems.map((sub) => (
                      <div key={sub.title} className="relative group">
                        {sub.subItems ? (
                          <>
                            <button
                              onClick={() => toggleSubMenu(sub.title)}
                              className="w-full flex justify-between items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                            >
                              {sub.title}
                              <FaChevronRight
                                className={`transition-transform ${
                                  openSubMenu === sub.title ? "rotate-90" : ""
                                }`}
                              />
                            </button>

                            <AnimatePresence>
                              {openSubMenu === sub.title && (
                                <motion.div
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -10 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute left-full top-0 mt-0 w-56 bg-white border border-gray-200 rounded-xl shadow-lg overflow-visible z-20"
                                >
                                  {sub.subItems.map((s) => (
                                    <a
                                      key={s.title}
                                      href={s.href}
                                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                                    >
                                      {s.title}
                                    </a>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          <a
                            href={sub.href}
                            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                          >
                            {sub.title}
                          </a>
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <FaBars size={22} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white border-t border-gray-200 overflow-hidden"
          >
            <div className="flex flex-col space-y-0 px-4 py-3">
              {menuItems.map((item) => (
                <div
                  key={item.title}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  {item.subItems ? (
                    <>
                      <button
                        onClick={() => toggleMenu(item.title)}
                        className="w-full flex justify-between items-center text-gray-700 hover:text-blue-600 font-medium py-3"
                      >
                        {item.title}
                        <FaChevronDown
                          className={`transition-transform ${
                            openMenu === item.title ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {/* Submenu Items */}
                      {openMenu === item.title && (
                        <div className="pl-4 pb-2">
                          {item.subItems.map((sub) => (
                            <div
                              key={sub.title}
                              className="border-t border-gray-100 first:border-t-0"
                            >
                              {sub.subItems ? (
                                <>
                                  <button
                                    onClick={() =>
                                      toggleMobileSubMenu(sub.title)
                                    }
                                    className="w-full flex justify-between items-center text-gray-600 hover:text-blue-600 py-2"
                                  >
                                    {sub.title}
                                    <FaChevronRight
                                      className={`transition-transform ${
                                        mobileSubMenu === sub.title
                                          ? "rotate-90"
                                          : ""
                                      }`}
                                    />
                                  </button>

                                  {/* Sub-submenu Items */}
                                  {mobileSubMenu === sub.title && (
                                    <div className="pl-4">
                                      {sub.subItems.map((s) => (
                                        <a
                                          key={s.title}
                                          href={s.href}
                                          className="block text-gray-500 hover:text-blue-600 py-2 border-b border-gray-50 last:border-b-0"
                                          onClick={() => setMobileOpen(false)}
                                        >
                                          {s.title}
                                        </a>
                                      ))}
                                    </div>
                                  )}
                                </>
                              ) : (
                                <a
                                  href={sub.href}
                                  className="block text-gray-600 hover:text-blue-600 py-2"
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {sub.title}
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="block text-gray-700 hover:text-blue-600 font-medium py-3"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.title}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
