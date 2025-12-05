import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { SOCIAL_LINKS } from "../const";

gsap.registerPlugin(useGSAP);

function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power1.inOut",
        },
      });

      tl.fromTo(
        ".title",
        { opacity: 0 },
        { opacity: 1, duration: 0.75, delay: 0.75 },
      );
      tl.to(".title", {
        scale: isMobile ? 0.8 : 0.65,
        duration: 1.5,
        delay: 1,
      });
      tl.to(
        ".title",
        {
          y: isMobile ? -200 : -250,
          duration: 1.25,
        },
        "-=80%",
      );
      tl.fromTo(
        ".avatar",
        { y: 100, scale: 1.2 },
        { y: 0, scale: 1, duration: 0.75 },
        ">-60%",
      );
      tl.fromTo(
        ".avatar",
        { opacity: 0 },
        { opacity: 1, duration: 0.75 },
        ">-55%",
      );
      tl.fromTo(
        ".description",
        { opacity: 0 },
        { opacity: 1, duration: 0.75 },
        "-=75%",
      );
      tl.fromTo(
        ".social-links li",
        { opacity: 0 },
        {
          opacity: 1,
          stagger: {
            ease: "power1.inOut",
            amount: 0.75,
            from: "random",
          },
        },
      );
    },
    { scope: containerRef },
  );

  return (
    <div
      className="flex h-screen flex-col items-center justify-center bg-blue-300"
      ref={containerRef}
    >
      <h2 className="title absolute top-1/2 left-1/2 min-w-full -translate-1/2 text-center sm:text-2xl md:text-3xl lg:text-7xl">
        hey there, welcome to <br /> my little corner of the internet
      </h2>
      <img
        className="avatar size-45 rounded-full bg-green-500 object-cover md:size-60"
        src="/image.png"
        alt="trev's fursona head art"
        fetchPriority="high"
      />
      <div className="description font-display mt-10 text-2xl">
        <p className="text-center text-lg md:text-xl">
          my name is trev, nice to meet you ;)
        </p>
        <p className="text-center text-lg md:text-xl">my socials are below</p>
        <p className="text-center text-sm text-slate-500 opacity-50">
          that's it, that's the whole site lol
        </p>
      </div>
      <ul className="social-links absolute bottom-40 flex flex-row items-center gap-3">
        {SOCIAL_LINKS.map(({ href, Icon, title }) => (
          <li key={title}>
            <a title={title} href={href}>
              <Icon className="size-10 md:size-8" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { Hero };
