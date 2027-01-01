import { Icon, type IconifyIcon } from "@iconify/react";
import accountLock from "@iconify-icons/mdi/account-lock";
import bird from "@iconify-icons/mdi/bird";
import butterfly from "@iconify-icons/mdi/butterfly";
import cat from "@iconify-icons/mdi/cat";
import dog from "@iconify-icons/mdi/dog";
import elephant from "@iconify-icons/mdi/elephant";
import fingerprint from "@iconify-icons/mdi/fingerprint";
import firewall from "@iconify-icons/mdi/firewall";
import fish from "@iconify-icons/mdi/fish";
import key from "@iconify-icons/mdi/key";
import lock from "@iconify-icons/mdi/lock";
import lockCheck from "@iconify-icons/mdi/lock-check";
import owl from "@iconify-icons/mdi/owl";
import paw from "@iconify-icons/mdi/paw";
import rabbit from "@iconify-icons/mdi/rabbit";
import shield from "@iconify-icons/mdi/shield";
import shieldCheck from "@iconify-icons/mdi/shield-check";
import shieldLock from "@iconify-icons/mdi/shield-lock";
import snake from "@iconify-icons/mdi/snake";
import turtle from "@iconify-icons/mdi/turtle";
import cPlusPlus from "@iconify-icons/logos/c-plusplus";
import css from "@iconify-icons/logos/css-3";
import html from "@iconify-icons/logos/html-5";
import java from "@iconify-icons/logos/java";
import javascript from "@iconify-icons/logos/javascript";
import python from "@iconify-icons/logos/python";
import typescript from "@iconify-icons/logos/typescript";

const backgroundFigures: { icon: IconifyIcon; className: string }[] = [
  { icon: cat, className: "background-art__figure--cat" },
  { icon: dog, className: "background-art__figure--dog" },
  { icon: paw, className: "background-art__figure--paw" },
  { icon: owl, className: "background-art__figure--owl" },
  { icon: rabbit, className: "background-art__figure--rabbit" },
  { icon: butterfly, className: "background-art__figure--butterfly" },
  { icon: fish, className: "background-art__figure--fish" },
  { icon: turtle, className: "background-art__figure--turtle" },
  { icon: snake, className: "background-art__figure--snake" },
  { icon: elephant, className: "background-art__figure--elephant" },
  { icon: bird, className: "background-art__figure--bird" },
  { icon: html, className: "background-art__figure--html" },
  { icon: javascript, className: "background-art__figure--javascript" },
  { icon: python, className: "background-art__figure--python" },
  { icon: css, className: "background-art__figure--css" },
  { icon: typescript, className: "background-art__figure--typescript" },
  { icon: java, className: "background-art__figure--java" },
  { icon: cPlusPlus, className: "background-art__figure--cplusplus" },
  { icon: shield, className: "background-art__figure--shield" },
  { icon: shieldLock, className: "background-art__figure--shield-lock" },
  { icon: shieldCheck, className: "background-art__figure--shield-check" },
  { icon: lockCheck, className: "background-art__figure--lock-check" },
  { icon: lock, className: "background-art__figure--lock" },
  { icon: key, className: "background-art__figure--key" },
  { icon: fingerprint, className: "background-art__figure--fingerprint" },
  { icon: firewall, className: "background-art__figure--firewall" },
  { icon: accountLock, className: "background-art__figure--account-lock" },
];

export default function BackgroundArt() {
  return (
    <div className="background-art" aria-hidden="true">
      {backgroundFigures.map(({ icon, className }) => (
        <Icon
          key={className}
          className={`background-art__figure ${className}`}
          icon={icon}
          aria-hidden="true"
          focusable="false"
        />
      ))}
    </div>
  );
}
