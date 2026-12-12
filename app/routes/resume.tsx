import type { Route } from "./+types/resume";
import Introduction from "~/views/Introduction";
import Contact from "~/views/Contact";
import Languages from "~/views/Languages";
import Education from "~/views/Education";
import Skills from "~/views/Skills";
import Employment from "~/views/Employment";
import Techstack from "~/views/Techstack";
import { DEFAULT_LANG, supportedLang } from "~/i18n";
import { translations } from "~/i18n/translations";
import Photo from "~/views/Photo";

export function meta({ params }: Route.MetaArgs) {
  const lang = supportedLang.find((l) => l === params.lang) ?? DEFAULT_LANG;
  const t = translations[lang];
  const title = `${import.meta.env.VITE_FULL_NAME} | ${t.nav.resume}`;
  const description = t.intro.bio;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "profile" },
    {
      property: "og:image",
      content: "https://minttdrazi.github.io/web_resume/photo.jpg",
    },
  ];
}

export default function Resume() {
  return (
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:gap-x-5 xl:gap-x-10 gap-y-10 lg:divide-x-2 divide-blush">
      <div className="space-y-10 lg:pr-5 xl:pr-10 max-w-3xl">
        <Introduction />
        <Employment />
        <Education />
      </div>
      <div className="space-y-10">
        <Photo />
        <Contact />
        <Skills />
        <Techstack />
        <Languages />
      </div>
    </div>
  );
}
