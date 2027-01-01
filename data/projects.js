import envasesBh from "@/public/proyectos/envases_bh-v2.webp";
import envasesLaMerced from "@/public/proyectos/envases_la_merced-v2.webp";
import experienciasGadol from "@/public/proyectos/experiencias_gadol-v2.webp";
import trainningMax from "@/public/proyectos/trainningmax-v2.webp";
import envasesBhShot from "@/public/proyectos/envases-bh-full.webp";
import envasesLaMercedShot from "@/public/proyectos/envases-la-merced-full.webp";
import experienciasGadolShot from "@/public/proyectos/experiencias-gadol-full.webp";
import trainningMaxShot from "@/public/proyectos/trainningmaxgym.com-desktop.webp";
import envasesBhMobile from "@/public/proyectos/www.envasesbh.mx-mobile.png";
import envasesLaMercedMobile from "@/public/proyectos/envaseslamerced.mx-lamerced.png";
import experienciasGadolMobile from "@/public/proyectos/experienciasgadolrentas.com.mx-mobile.png";
import trainningMaxMobile from "@/public/proyectos/trainningmaxgym.com-mobile.webp";

export const projects = [
  {
    id: "envases-bh",
    category: "Sitio corporativo",
    title: "Envases BH",
    description:
      "Fabricante de envases PET en México. Un sitio con catálogo de productos, servicios y proyectos a medida.",
    src: envasesBh,
    screenshot: envasesBhShot,
    mobileScreenshot: envasesBhMobile,
    scrollTime: 5.5,
    alt: "Logo de Envases BH",
    imageAlt:
      "Portada del sitio de Envases BH con envases PET y su menú de navegación",
    logoScale: 0.8,
    href: "https://envasesbh.mx",
    domain: "envasesbh.mx",
  },
  {
    id: "envases-la-merced",
    category: "Catálogo y sucursales",
    title: "Envases La Merced",
    description:
      "Distribuidor de envases PET al mayoreo. Catálogo de botellas, frascos y tapas, información de sucursales y contacto.",
    src: envasesLaMerced,
    screenshot: envasesLaMercedShot,
    mobileScreenshot: envasesLaMercedMobile,
    scrollTime: 4.2,
    alt: "Logo de Envases La Merced",
    imageAlt:
      "Portada del sitio de Envases La Merced con botellas PET y su menú de navegación",
    href: "https://www.envaseslamerced.mx/",
    domain: "envaseslamerced.mx",
  },
  {
    id: "experiencias-gadol",
    category: "Eventos y renta",
    title: "Experiencias Gadol Rentas",
    description:
      "Renta de equipo y mobiliario para eventos en CDMX y Área Metropolitana: carpas, mesas, sillas y equipo de cocina.",
    src: experienciasGadol,
    screenshot: experienciasGadolShot,
    mobileScreenshot: experienciasGadolMobile,
    scrollTime: 4.8,
    alt: "Logo de Experiencias Gadol Rentas",
    imageAlt:
      "Portada del sitio de Experiencias Gadol Rentas con una carpa iluminada para eventos",
    href: "https://experienciasgadolrentas.com.mx",
    domain: "experienciasgadolrentas.com.mx",
  },
  {
    id: "trainning-max-gym",
    category: "Gimnasio y fitness",
    title: "Trainning Max Gym",
    description:
      "Sitio web para Trainning Max Gym, con información de servicios, horarios y contacto para nuevos clientes.",
    src: trainningMax,
    screenshot: trainningMaxShot,
    mobileScreenshot: trainningMaxMobile,
    scrollTime: 5.2,
    alt: "Logo de Trainning Max Gym",
    imageAlt: "Logo de Trainning Max Gym",
    logoScale: 1.18,
    href: "https://trainningmaxgym.com",
    domain: "trainningmaxgym.com",
  },
];
