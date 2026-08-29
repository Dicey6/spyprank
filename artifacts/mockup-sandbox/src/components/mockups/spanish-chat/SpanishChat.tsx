import { type FormEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  Archive,
  AtSign,
  BellOff,
  Camera,
  CheckCircle2,
  CheckCheck,
  ChevronRight,
  CircleUserRound,
  DownloadCloud,
  LockKeyhole,
  MessageCircle,
  MoreHorizontal,
  Music2,
  Phone,
  Pin,
  Plus,
  RefreshCw,
  Search,
  Settings2,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";

type AvatarTone = "coral" | "ocean" | "sun" | "plum" | "ink" | "sage" | "rose";

type Chat = {
  id: string;
  name: string;
  snippet: string;
  time: string;
  avatar: string;
  avatarUrl: string;
  tone: AvatarTone;
  unread?: number;
  pinned?: boolean;
  muted?: boolean;
  group?: boolean;
};

type LockPhase = "preview" | "code" | "revealed" | "waiting";

const ACCESS_CODE = "HVCK111";

const chats: Chat[] = [
  {
    id: "heraldo",
    name: "El Heraldo",
    snippet: "Marina: Les comparto el resumen de la reunión de hoy. Revisen los puntos marcados antes de las seis.",
    time: "10:24",
    avatar: "EH",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "coral",
    unread: 3,
    pinned: true,
    group: true,
  },
  {
    id: "club",
    name: "Club de Lectura",
    snippet: "Tomás: ¿Alguien terminó el capítulo siete? Me quedé pensando en la última escena toda la noche.",
    time: "09:48",
    avatar: "CL",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "plum",
    unread: 6,
    group: true,
  },
  {
    id: "lucia",
    name: "Lucía Moreno",
    snippet: "Te envío las fotos de la exposición de ayer. La sala azul quedó preciosa con esa luz de la tarde.",
    time: "09:16",
    avatar: "LM",
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ocean",
    muted: true,
  },
  {
    id: "noticias",
    name: "Noticias Hoy",
    snippet: "La ciudad inaugura su nueva biblioteca central este sábado. Consulta horarios y actividades gratuitas.",
    time: "08:52",
    avatar: "NH",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ink",
    unread: 1,
    pinned: true,
    group: true,
  },
  {
    id: "garcia",
    name: "Familia García",
    snippet: "Sofía: La comida es a las dos, no se olviden. Mamá dice que esta vez sí habrá postre para todos.",
    time: "Ayer",
    avatar: "FG",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sun",
    muted: true,
    group: true,
  },
  {
    id: "diego",
    name: "Diego Salvatierra",
    snippet: "Audio · 0:42 · “Te cuento lo que pasó con la reserva y te llamo después de comer”.",
    time: "Ayer",
    avatar: "DS",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sage",
  },
  {
    id: "ines",
    name: "Inés y yo",
    snippet: "Tú: Llegamos en diez minutos. Guarda una mesa cerca de la ventana y pedimos al llegar.",
    time: "Lun",
    avatar: "IY",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "rose",
  },
  {
    id: "ana",
    name: "Ana Beltrán",
    snippet: "Perfecto, lo reviso esta tarde y te mando los cambios antes de la cena.",
    time: "Lun",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "coral",
  },
  {
    id: "javier",
    name: "Javier Ortega",
    snippet: "¿Te viene bien salir un poco antes? Hay bastante tráfico por la avenida.",
    time: "Dom",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ocean",
  },
  {
    id: "valentina",
    name: "Valentina Ruiz",
    snippet: "Te guardé un sitio para el taller. Empieza a las siete en punto.",
    time: "Dom",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "plum",
  },
  {
    id: "pablo",
    name: "Pablo Herrera",
    snippet: "Ya subí los documentos a la carpeta compartida. Avísame si falta alguno.",
    time: "Sáb",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ink",
    unread: 2,
  },
  {
    id: "marta",
    name: "Marta Soler",
    snippet: "Qué alegría verte ayer. La próxima vez hacemos la ruta completa.",
    time: "Sáb",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sun",
    muted: true,
  },
  {
    id: "sergio",
    name: "Sergio Navarro",
    snippet: "La reserva está confirmada para cuatro personas a las nueve y media.",
    time: "Vie",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sage",
  },
  {
    id: "camila",
    name: "Camila León",
    snippet: "Te paso la receta de la tarta. Es más fácil de lo que parece.",
    time: "Vie",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "rose",
  },
  {
    id: "andres",
    name: "Andrés Vega",
    snippet: "Cuando llegues, escríbeme y bajo a abrirte la puerta principal.",
    time: "Jue",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ocean",
  },
  {
    id: "paula",
    name: "Paula Castillo",
    snippet: "Me encantó la propuesta. Podemos hablarlo con calma mañana por la mañana.",
    time: "Jue",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "coral",
  },
  {
    id: "rafa",
    name: "Rafa Molina",
    snippet: "Te mando la ubicación exacta; está a dos calles de la plaza.",
    time: "Mié",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "plum",
    pinned: true,
  },
  {
    id: "elena",
    name: "Elena Márquez",
    snippet: "He dejado las llaves en recepción. Escríbeme cuando estés abajo y te aviso.",
    time: "Mié",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "coral",
  },
  {
    id: "nico",
    name: "Nico Fernández",
    snippet: "La presentación quedó muy bien. Solo cambiaría la última diapositiva.",
    time: "Mar",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ocean",
    unread: 4,
  },
  {
    id: "julia",
    name: "Julia Prieto",
    snippet: "¿Has visto el sitio nuevo cerca del parque? El café está buenísimo.",
    time: "Mar",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "rose",
  },
  {
    id: "marco",
    name: "Marco Silva",
    snippet: "Te envío el enlace del evento. Las entradas salen a la venta mañana.",
    time: "Lun",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1502378735452-bc7d86632805?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sage",
    muted: true,
  },
  {
    id: "laura",
    name: "Laura Campos",
    snippet: "Llegamos un poco tarde, pero guardadnos dos sillas junto a la ventana.",
    time: "Lun",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sun",
    group: true,
    unread: 8,
  },
  {
    id: "oscar",
    name: "Óscar Vidal",
    snippet: "Todo listo para mañana. Te confirmo la hora exacta después de la llamada.",
    time: "Dom",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ink",
  },
  {
    id: "sofia",
    name: "Sofía Ríos",
    snippet: "Me acordé de ti al pasar por esa librería. Te mando una foto del escaparate.",
    time: "Dom",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "plum",
  },
  {
    id: "senderismo",
    name: "Rutas de Senderismo",
    snippet: "Lucía: El domingo parece despejado. ¿Mantenemos la salida a las ocho?",
    time: "Sáb",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sage",
    group: true,
    pinned: true,
  },
  {
    id: "tomas",
    name: "Tomás Aguilar",
    snippet: "Gracias por la recomendación. Empecé la serie anoche y ya voy por el cuarto episodio.",
    time: "Sáb",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ocean",
  },
  {
    id: "claudia",
    name: "Claudia Ferrer",
    snippet: "Cuando tengas un minuto, dime qué te parece la nueva propuesta de colores.",
    time: "Vie",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "coral",
    unread: 1,
  },
  {
    id: "martin",
    name: "Martín Cruz",
    snippet: "El paquete llega entre las cinco y las siete. Te aviso en cuanto lo tenga.",
    time: "Jue",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "ink",
  },
  {
    id: "piso",
    name: "Piso 4 · La Alameda",
    snippet: "Carla: ¿Podemos dejar la reunión de vecinos para el jueves por la tarde?",
    time: "Jue",
    avatar: "",
    avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&h=160&q=85",
    tone: "sun",
    group: true,
    muted: true,
  },
];

const styles = `
  .sc-root {
    --sc-ink: #151719;
    --sc-muted: #747877;
    --sc-line: #e8e8e5;
    --sc-soft: #f1f2ef;
    --sc-green: #16a66a;
    --sc-green-dark: #087749;
    --sc-popup-outline: #087749;
    min-height: 100dvh;
    background: #fcfcfa;
    color: var(--sc-ink);
    font-family: "Avenir Next", "Trebuchet MS", ui-sans-serif, system-ui, sans-serif;
    letter-spacing: -0.02em;
    -webkit-font-smoothing: antialiased;
  }
  .sc-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  .sc-root * { box-sizing: border-box; }
  .sc-frame {
    position: relative;
    width: min(100%, 390px);
    min-height: 100dvh;
    margin: 0 auto;
    overflow: hidden;
    background: #fcfcfa;
  }
   .sc-frame--locked .sc-header,
   .sc-frame--locked .sc-content,
   .sc-frame--locked .sc-bottom-nav {
     filter: blur(8px);
     opacity: .72;
     pointer-events: none;
     transform: scale(1.015);
     transition: filter .35s ease, opacity .35s ease, transform .35s ease;
   }
  .sc-loading {
    display: flex;
    min-height: 100dvh;
    align-items: center;
    justify-content: center;
    padding: 32px;
  }
  .sc-loading-inner { width: min(100%, 250px); text-align: center; animation: sc-rise .55s ease both; }
  .sc-loading-mark {
    display: grid;
    width: 58px;
    height: 58px;
    margin: 0 auto 21px;
    place-items: center;
    border-radius: 20px;
    color: #fff;
    background: var(--sc-green);
    box-shadow: 0 10px 25px rgba(22,166,106,.18);
  }
  .sc-loading-mark svg { width: 30px; height: 30px; stroke-width: 2.7; }
   .sc-loading-title {
    margin: 0;
    font-size: 16px;
     font-weight: 650;
    letter-spacing: -.03em;
  }
  .sc-loading-subtitle { margin: 7px 0 23px; color: var(--sc-muted); font-size: 12px; }
  .sc-progress { height: 3px; overflow: hidden; border-radius: 99px; background: #e3e7e2; }
  .sc-progress::after {
    display: block;
    width: 34%;
    height: 100%;
    border-radius: inherit;
    background: var(--sc-green);
    content: "";
     animation: sc-progress 6s cubic-bezier(.45,.05,.55,.95) forwards;
  }
  .sc-header { padding: 21px 18px 0; }
  .sc-header-actions { display: flex; align-items: center; justify-content: space-between; }
  .sc-action-group { display: flex; align-items: center; gap: 10px; }
  .sc-icon-btn {
    display: grid;
    width: 43px;
    height: 43px;
    place-items: center;
    border: 0;
    border-radius: 50%;
    color: #1c1e1f;
    background: #fff;
    box-shadow: 0 2px 12px rgba(32, 37, 34, .06);
    cursor: pointer;
    transition: transform .16s ease, background .16s ease;
  }
  .sc-icon-btn:hover { background: #f0f2ee; transform: translateY(-1px); }
  .sc-icon-btn:active, .sc-row:active, .sc-bottom-item:active { transform: scale(.97); }
  .sc-icon-btn svg { width: 20px; height: 20px; stroke-width: 2.4; }
  .sc-icon-btn--add { color: #fff; background: var(--sc-green); box-shadow: 0 5px 15px rgba(22,166,106,.2); }
  .sc-icon-btn--add:hover { background: #11935d; }
   .sc-heading { margin: 17px 0 15px; font-size: 38px; font-weight: 760; line-height: .98; letter-spacing: -.065em; }
  .sc-search-wrap { position: relative; }
  .sc-search-icon { position: absolute; top: 50%; left: 15px; width: 19px; height: 19px; color: #747a77; transform: translateY(-50%); }
  .sc-search {
    width: 100%;
    height: 48px;
    padding: 0 16px 0 46px;
    border: 1px solid transparent;
    outline: none;
    border-radius: 18px;
    color: var(--sc-ink);
    background: var(--sc-soft);
    font: inherit;
    font-size: 15px;
    font-weight: 650;
    letter-spacing: -.025em;
    transition: border-color .16s ease, background .16s ease;
  }
  .sc-search::placeholder { color: #6f7572; opacity: 1; }
  .sc-search:focus { border-color: #9bceb7; background: #f5f7f3; }
  .sc-popover {
    position: absolute;
    z-index: 3;
    top: 72px;
    left: 18px;
    width: 176px;
    padding: 7px;
     border: 1px solid var(--sc-popup-outline);
    border-radius: 15px;
    background: rgba(255,255,253,.97);
    box-shadow: 0 16px 34px rgba(20,28,23,.12);
    animation: sc-pop .18s ease both;
  }
   .sc-popover button { display: flex; width: 100%; align-items: center; gap: 9px; padding: 10px 9px; border: 0; border-radius: 10px; color: #333735; background: transparent; font: inherit; font-size: 12px; font-weight: 600; text-align: left; cursor: pointer; }
  .sc-popover button:hover { background: #f0f4ef; }
  .sc-popover svg { width: 15px; color: var(--sc-green-dark); }
   .sc-content { max-height: calc(100dvh - 150px); overflow-y: auto; padding: 17px 18px 108px; scroll-behavior: smooth; scrollbar-width: none; }
   .sc-content::-webkit-scrollbar { display: none; }
   .sc-update-banner {
     margin: 14px 18px 0;
     padding: 12px 13px 11px;
     border: 1px solid #cfe7d7;
     border-radius: 16px;
     color: #155c3d;
     background: #f0faf3;
     box-shadow: 0 5px 16px rgba(28, 108, 67, .07);
     animation: sc-rise .25s ease both;
   }
   .sc-update-line { display: flex; align-items: center; gap: 9px; }
    .sc-update-icon { width: 17px; height: 17px; flex: 0 0 auto; animation: sc-spin 1.8s linear infinite; }
   .sc-update-copy { min-width: 0; flex: 1; }
   .sc-update-copy strong { display: block; font-size: 12px; font-weight: 650; }
   .sc-update-copy small { display: block; margin-top: 2px; color: #56806a; font-size: 10px; font-weight: 450; }
   .sc-update-percent { color: #168252; font-size: 11px; font-weight: 650; }
   .sc-update-progress { height: 3px; margin-top: 9px; overflow: hidden; border-radius: 99px; background: #d7eee0; }
   .sc-update-progress span { display: block; height: 100%; border-radius: inherit; background: var(--sc-green); transition: width .12s linear; }
  .sc-archive-row {
    display: flex;
    width: 100%;
    align-items: center;
    gap: 15px;
    padding: 1px 0 14px;
    border: 0;
    border-bottom: 1px solid var(--sc-line);
    color: #585e5b;
    background: transparent;
    font: inherit;
    text-align: left;
    cursor: pointer;
  }
  .sc-archive-icon { display: grid; width: 43px; height: 43px; place-items: center; color: #666d69; }
  .sc-archive-icon svg { width: 22px; height: 22px; }
   .sc-archive-label { flex: 1; font-size: 17px; font-weight: 650; }
   .sc-archive-count { color: var(--sc-green); font-size: 18px; font-weight: 700; }
   .sc-row {
    display: flex;
    width: 100%;
    align-items: center;
    gap: 12px;
     min-height: 84px;
     padding: 13px 0;
    border: 0;
    border-bottom: 1px solid var(--sc-line);
    color: inherit;
    background: transparent;
    font: inherit;
    text-align: left;
    cursor: pointer;
    transition: background .16s ease, transform .16s ease;
  }
  .sc-row:hover { background: rgba(237,242,236,.62); }
   .sc-avatar {
    display: grid;
    position: relative;
    flex: 0 0 57px;
    width: 57px;
    height: 57px;
    place-items: center;
    overflow: hidden;
    border: 2px solid rgba(255,255,255,.9);
    border-radius: 50%;
    color: #fff;
    font-size: 15px;
     font-weight: 650;
    letter-spacing: .02em;
    box-shadow: 0 1px 4px rgba(23,28,26,.12);
  }
   .sc-avatar img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center; }
   .sc-avatar::before { position: absolute; right: 7px; bottom: 3px; width: 17px; height: 17px; border: 2px solid currentColor; border-radius: 50%; opacity: .22; content: ""; }
  .sc-avatar::after { position: absolute; right: 11px; bottom: 7px; width: 9px; height: 5px; border-radius: 8px 8px 3px 3px; background: currentColor; opacity: .22; content: ""; }
  .sc-avatar--coral { background: linear-gradient(135deg, #d66a58, #963b46); }
  .sc-avatar--ocean { background: linear-gradient(135deg, #5babc0, #326e98); }
  .sc-avatar--sun { color: #554029; background: linear-gradient(135deg, #f0c36c, #cf7a42); }
  .sc-avatar--plum { background: linear-gradient(135deg, #aa7aa0, #5e456f); }
  .sc-avatar--ink { background: linear-gradient(135deg, #59676b, #212d32); }
  .sc-avatar--sage { background: linear-gradient(135deg, #9ab39a, #4d7566); }
  .sc-avatar--rose { background: linear-gradient(135deg, #d99393, #9b5368); }
  .sc-row-copy { min-width: 0; flex: 1; }
  .sc-row-top { display: flex; align-items: baseline; gap: 8px; }
   .sc-name { min-width: 0; overflow: hidden; flex: 1; font-size: 16px; font-weight: 650; letter-spacing: -.035em; text-overflow: ellipsis; white-space: nowrap; }
   .sc-time { flex: 0 0 auto; color: #707572; font-size: 12px; font-weight: 600; }
  .sc-time--unread { color: var(--sc-green); }
   .sc-row-bottom { display: flex; align-items: flex-start; gap: 5px; min-width: 0; margin-top: 4px; color: #777c79; }
   .sc-snippet { display: -webkit-box; overflow: hidden; flex: 1; font-size: 13px; font-weight: 450; line-height: 1.3; text-overflow: ellipsis; white-space: normal; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  .sc-snippet svg { display: inline; width: 14px; height: 14px; margin-right: 3px; vertical-align: -3px; }
   .sc-row-meta { display: flex; align-items: center; gap: 8px; padding-top: 1px; }
  .sc-row-meta svg { width: 16px; height: 16px; color: #7a807c; }
  .sc-row-meta .sc-pin { width: 15px; color: #747a76; fill: #747a76; }
   .sc-badge { display: grid; min-width: 20px; height: 20px; padding: 0 5px; place-items: center; border-radius: 99px; color: #fff; background: var(--sc-green); font-size: 11px; font-weight: 700; }
  .sc-no-results { padding: 58px 25px; color: var(--sc-muted); text-align: center; }
  .sc-no-results strong { display: block; margin-bottom: 7px; color: var(--sc-ink); font-size: 16px; }
  .sc-bottom-nav {
    display: flex;
    position: fixed;
    z-index: 5;
    right: 50%;
    bottom: 13px;
    width: min(calc(100% - 28px), 362px);
    height: 63px;
    align-items: stretch;
    justify-content: space-around;
    padding: 6px 5px;
    border: 1px solid rgba(227,230,225,.95);
    border-radius: 33px;
    background: rgba(255,255,253,.94);
    box-shadow: 0 9px 28px rgba(31,36,33,.14);
    transform: translateX(50%);
    backdrop-filter: blur(14px);
  }
   .sc-bottom-item { 
    display: flex;
    position: relative;
    flex: 1;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    border: 0;
    border-radius: 24px;
    color: #2b302e;
    background: transparent;
    font: inherit;
    font-size: 10px;
    font-weight: 650;
    cursor: pointer;
    transition: transform .16s ease, background .16s ease;
  }
  .sc-bottom-item:hover { background: #f1f5f0; }
  .sc-bottom-item svg { width: 24px; height: 24px; stroke-width: 2; }
  .sc-bottom-item--active { color: #111; background: #eef1ed; }
  .sc-nav-badge { position: absolute; top: 0; right: 11px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 10px; color: #fff; background: var(--sc-green); font-size: 10px; line-height: 19px; }
  .sc-toast { position: fixed; z-index: 9; bottom: 90px; left: 50%; padding: 10px 14px; border-radius: 13px; color: #fff; background: #212724; box-shadow: 0 8px 20px rgba(0,0,0,.14); font-size: 12px; font-weight: 700; transform: translateX(-50%); animation: sc-rise .2s ease both; }
  .sc-modal-backdrop { display: grid; position: fixed; z-index: 10; inset: 0; place-items: center; padding: 22px; background: rgba(21,26,23,.4); animation: sc-fade .2s ease both; }
   .sc-modal { width: min(100%, 350px); overflow: hidden; border: 1px solid var(--sc-popup-outline); border-radius: 26px; background: #fbfcf9; box-shadow: 0 22px 60px rgba(17,23,20,.24); animation: sc-rise .22s ease both; }
  .sc-modal-head { display: flex; align-items: center; gap: 11px; padding: 17px 17px 14px; border-bottom: 1px solid var(--sc-line); }
  .sc-modal-head .sc-avatar { flex-basis: 40px; width: 40px; height: 40px; font-size: 11px; }
  .sc-modal-head .sc-avatar::before, .sc-modal-head .sc-avatar::after { display: none; }
  .sc-modal-head-copy { flex: 1; }
   .sc-modal-name { margin: 0; font-size: 15px; font-weight: 650; }
   .sc-modal-status { margin: 3px 0 0; color: var(--sc-green-dark); font-size: 11px; font-weight: 600; }
  .sc-close { display: grid; width: 31px; height: 31px; place-items: center; border: 0; border-radius: 50%; color: #59605c; background: #f0f2ee; cursor: pointer; }
  .sc-close:hover { background: #e5ebe5; }
  .sc-close svg { width: 17px; }
  .sc-obscured { position: relative; height: 148px; padding: 18px; overflow: hidden; background: #e9ede8; }
  .sc-obscured::after { position: absolute; inset: 0; background: rgba(233,237,232,.45); content: ""; backdrop-filter: blur(9px); }
  .sc-fake-bubble { width: 78%; height: 31px; margin-bottom: 11px; border-radius: 15px 15px 15px 4px; background: #c4d1c7; }
  .sc-fake-bubble--right { width: 61%; margin-left: auto; border-radius: 15px 15px 4px 15px; background: #abd8ba; }
  .sc-permission { position: relative; z-index: 1; display: flex; height: 100%; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
  .sc-permission-icon { display: grid; width: 38px; height: 38px; margin-bottom: 9px; place-items: center; border-radius: 50%; color: var(--sc-green-dark); background: #e4f4e9; }
  .sc-permission-icon svg { width: 19px; }
   .sc-permission h3 { margin: 0; font-size: 16px; font-weight: 700; letter-spacing: -.035em; }
  .sc-permission p { max-width: 236px; margin: 6px 0 0; color: #68706b; font-size: 12px; line-height: 1.4; }
  .sc-modal-footer { padding: 16px 17px 18px; }
   .sc-request-btn { display: flex; width: 100%; height: 44px; align-items: center; justify-content: center; gap: 7px; border: 0; border-radius: 14px; color: #fff; background: var(--sc-green); font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; transition: background .16s ease, transform .16s ease; }
  .sc-request-btn:hover { background: #118d59; }
  .sc-request-btn:active { transform: scale(.98); }
  .sc-request-btn svg { width: 16px; }
   .sc-sync-backdrop {
     display: grid;
     position: fixed;
     z-index: 20;
     inset: 0;
     place-items: center;
     padding: 20px;
     background: rgba(19, 28, 23, .42);
     backdrop-filter: blur(7px);
     animation: sc-fade .25s ease both;
   }
   .sc-sync-card {
     width: min(100%, 330px);
     padding: 23px 20px 20px;
     border: 1px solid var(--sc-popup-outline);
     border-radius: 25px;
     background: rgba(252, 254, 250, .98);
     box-shadow: 0 24px 65px rgba(12, 21, 16, .27);
     animation: sc-rise .28s ease both;
   }
   .sc-sync-icon {
     color: var(--sc-green-dark);
     background: #e2f4e8;
   }
   .sc-sync-icon svg { width: 23px; height: 23px; animation: sc-spin 1.8s linear infinite; }
   .sc-sync-title { margin: 0; color: #171c19; font-size: 20px; font-weight: 700; letter-spacing: -.045em; text-align: center; }
   .sc-sync-copy { margin: 7px auto 0; max-width: 267px; color: #69746e; font-size: 12px; font-weight: 450; line-height: 1.45; text-align: center; }
   .sc-sync-progress-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 19px; color: #506158; font-size: 11px; font-weight: 650; }
   .sc-sync-progress-row strong { color: var(--sc-green-dark); font-size: 12px; }
   .sc-sync-progress { height: 5px; margin-top: 8px; overflow: hidden; border-radius: 99px; background: #d7eee0; }
   .sc-sync-progress span { display: block; height: 100%; border-radius: inherit; background: var(--sc-green); transition: width .12s linear; }
   .sc-lock-backdrop {
     display: grid;
     position: fixed;
     z-index: 20;
     inset: 0;
     place-items: center;
     padding: 20px;
     background: rgba(19, 28, 23, .42);
     backdrop-filter: blur(2px);
     animation: sc-fade .25s ease both;
   }
   .sc-lock-card {
     width: min(100%, 330px);
     padding: 23px 20px 20px;
     border: 1px solid var(--sc-popup-outline);
     border-radius: 25px;
     background: rgba(252, 254, 250, .98);
     box-shadow: 0 24px 65px rgba(12, 21, 16, .27);
     animation: sc-rise .28s ease both;
   }
   .sc-lock-icon {
     display: grid;
     width: 46px;
     height: 46px;
     margin: 0 auto 13px;
     place-items: center;
     border-radius: 16px;
     color: var(--sc-green-dark);
     background: #e2f4e8;
   }
   .sc-lock-icon svg { width: 22px; height: 22px; }
   .sc-lock-title { margin: 0; color: #171c19; font-size: 20px; font-weight: 700; letter-spacing: -.045em; text-align: center; }
   .sc-lock-copy { margin: 7px auto 0; max-width: 267px; color: #69746e; font-size: 12px; font-weight: 450; line-height: 1.45; text-align: center; }
   .sc-lock-form { margin-top: 18px; }
   .sc-lock-label { display: block; margin-bottom: 7px; color: #414a45; font-size: 11px; font-weight: 650; }
   .sc-lock-input {
     width: 100%;
     height: 46px;
     padding: 0 14px;
     border: 1px solid #dce5dd;
     outline: none;
     border-radius: 13px;
     color: #17211b;
     background: #f5f8f4;
     font: inherit;
     font-size: 15px;
     font-weight: 600;
     letter-spacing: .12em;
     text-align: center;
     transition: border-color .16s ease, background .16s ease, box-shadow .16s ease;
   }
   .sc-lock-input:focus { border-color: #67b88c; background: #fff; box-shadow: 0 0 0 3px rgba(22, 166, 106, .12); }
   .sc-lock-input::placeholder { color: #98a39c; font-size: 12px; letter-spacing: .02em; }
   .sc-lock-error { min-height: 17px; margin: 7px 0 0; color: #b74747; font-size: 11px; font-weight: 550; text-align: center; }
   .sc-unlock-btn { display: flex; width: 100%; height: 44px; align-items: center; justify-content: center; gap: 7px; margin-top: 7px; border: 0; border-radius: 13px; color: #fff; background: var(--sc-green); font: inherit; font-size: 13px; font-weight: 650; cursor: pointer; transition: background .16s ease, transform .16s ease; }
   .sc-unlock-btn:hover { background: #118d59; }
   .sc-unlock-btn:active { transform: scale(.98); }
   .sc-unlock-btn svg { width: 17px; }
   .sc-lock-note { margin: 13px 0 0; color: #89938d; font-size: 10px; font-weight: 450; line-height: 1.4; text-align: center; }
   .sc-waiting-icon { color: #168252; background: #e3f5e8; }
   .sc-waiting-icon svg { width: 24px; height: 24px; }
   .sc-waiting-pill { display: flex; width: fit-content; align-items: center; gap: 6px; margin: 16px auto 0; padding: 7px 10px; border-radius: 99px; color: #17734b; background: #e8f7ec; font-size: 10px; font-weight: 650; }
   .sc-waiting-pill span { width: 6px; height: 6px; border-radius: 50%; background: #1aab6d; box-shadow: 0 0 0 4px rgba(26, 171, 109, .12); }
  @keyframes sc-progress { from { width: 5%; transform: translateX(-100%); } to { width: 100%; transform: translateX(0); } }
  @keyframes sc-rise { from { opacity: 0; transform: translateY(7px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes sc-pop { from { opacity: 0; transform: translateY(-4px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
  @keyframes sc-fade { from { opacity: 0; } to { opacity: 1; } }
   @keyframes sc-spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) {
     .sc-loading-inner, .sc-progress::after, .sc-modal-backdrop, .sc-modal, .sc-popover, .sc-toast, .sc-update-banner, .sc-update-icon, .sc-sync-backdrop, .sc-sync-card, .sc-sync-icon svg, .sc-lock-backdrop, .sc-lock-card { animation: none; }
    .sc-icon-btn, .sc-row, .sc-bottom-item, .sc-request-btn { transition: none; }
  }
`;

export function SpanishChat() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.sessionStorage.getItem("spanish-chat-ready") !== "1";
  });
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("Chats");
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const contentRef = useRef<HTMLElement>(null);
  const [lockPhase, setLockPhase] = useState<LockPhase>("preview");
  const [accessCode, setAccessCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [syncProgress, setSyncProgress] = useState(0);

  useEffect(() => {
    if (!isLoading) return;
    const timer = window.setTimeout(() => setIsLoading(false), 6000);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  useEffect(() => {
    if (!isLoading) window.sessionStorage.setItem("spanish-chat-ready", "1");
  }, [isLoading]);

  useEffect(() => {
    if (isLoading || lockPhase !== "preview") return;
    const content = contentRef.current;
    if (!content) return;

    const startedAt = performance.now();
    let frameId = 0;
    const scrollAndLock = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 1500);
      const maxScroll = Math.max(content.scrollHeight - content.clientHeight, 0);
      content.scrollTop = maxScroll * progress;
      if (progress >= 1) {
        content.scrollTop = 0;
        setLockPhase("code");
        return;
      }
      frameId = window.requestAnimationFrame(scrollAndLock);
    };

    frameId = window.requestAnimationFrame(scrollAndLock);
    return () => window.cancelAnimationFrame(frameId);
  }, [isLoading, lockPhase]);

  useEffect(() => {
    if (lockPhase !== "revealed") return;
    const startedAt = Date.now();
    const progressTimer = window.setInterval(() => {
      setSyncProgress(Math.min(100, Math.round(((Date.now() - startedAt) / 6000) * 100)));
    }, 100);
    const lockTimer = window.setTimeout(() => {
      setSyncProgress(100);
      setLockPhase("waiting");
    }, 6000);
    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(lockTimer);
    };
  }, [lockPhase]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!selectedChat) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedChat(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedChat]);

  const visibleChats = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("es");
    if (!normalizedSearch) return chats;
    return chats.filter((chat) =>
      `${chat.name} ${chat.snippet}`.toLocaleLowerCase("es").includes(normalizedSearch),
    );
  }, [search]);

  const notify = (message: string) => {
    setToast(message);
    setMenuOpen(false);
  };

  const handleAccessSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (accessCode.trim().toUpperCase() !== ACCESS_CODE) {
      setCodeError("El código no coincide. Inténtalo de nuevo.");
      return;
    }
    setCodeError("");
    setSyncProgress(2);
    setAccessCode("");
    setLockPhase("revealed");
  };

  if (isLoading) {
    return (
      <div className="sc-root">
        <style>{styles}</style>
        <main className="sc-frame sc-loading" aria-live="polite">
          <div className="sc-loading-inner">
            <div className="sc-loading-mark" aria-hidden="true"><MessageCircle /></div>
            <h1 className="sc-loading-title">Actualizando chats desde el servidor</h1>
            <p className="sc-loading-subtitle">Un momento, estamos preparando tu bandeja</p>
            <div className="sc-progress" role="progressbar" aria-label="Actualizando conversaciones" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="sc-root">
      <style>{styles}</style>
       <main className={`sc-frame ${lockPhase === "code" || lockPhase === "revealed" || lockPhase === "waiting" ? "sc-frame--locked" : ""}`}>
        <header className="sc-header">
          <div className="sc-header-actions">
            <div className="sc-action-group">
              <button className="sc-icon-btn" type="button" aria-label="Abrir más opciones" onClick={() => setMenuOpen((open) => !open)}>
                <MoreHorizontal />
              </button>
              <button className="sc-icon-btn" type="button" aria-label="Abrir cámara" onClick={() => notify("La cámara estará disponible pronto")}>
                <Camera />
              </button>
            </div>
            <button className="sc-icon-btn sc-icon-btn--add" type="button" aria-label="Nuevo chat" onClick={() => notify("Elige un contacto para comenzar un chat")}>
              <Plus />
            </button>
          </div>
          {menuOpen && (
            <div className="sc-popover" role="menu">
              <button type="button" role="menuitem" onClick={() => notify("Todos los chats están al día")}><CheckCheck /> Marcar como leídos</button>
              <button type="button" role="menuitem" onClick={() => notify("Configuración de chats")}><Settings2 /> Configuración</button>
            </div>
          )}
          <h1 className="sc-heading">Chats</h1>
          <div className="sc-search-wrap">
            <Search className="sc-search-icon" aria-hidden="true" />
            <label className="sc-sr-only" htmlFor="chat-search">Buscar en tus chats</label>
            <input
              id="chat-search"
              className="sc-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar en tus chats"
            />
          </div>
        </header>

        {lockPhase === "revealed" && (
          <div className="sc-update-banner" role="status" aria-live="polite">
            <div className="sc-update-line">
              <RefreshCw className="sc-update-icon" aria-hidden="true" />
              <span className="sc-update-copy">
                <strong>Chats y contactos actualizados</strong>
                <small>Descarga segura completada. Sincronizando cambios.</small>
              </span>
              <span className="sc-update-percent">{syncProgress}%</span>
            </div>
            <div className="sc-update-progress" aria-hidden="true"><span style={{ width: `${syncProgress}%` }} /></div>
          </div>
        )}

        <section ref={contentRef} className="sc-content" aria-label="Lista de conversaciones">
          <button className="sc-archive-row" type="button" onClick={() => notify("No tienes chats archivados")}>
            <span className="sc-archive-icon"><Archive /></span>
            <span className="sc-archive-label">Archivados</span>
            <span className="sc-archive-count"><AtSign size={20} /></span>
            <ChevronRight size={17} aria-hidden="true" />
          </button>
          {visibleChats.length > 0 ? visibleChats.map((chat) => (
            <button className="sc-row" type="button" key={chat.id} onClick={() => setSelectedChat(chat)} aria-label={`Abrir chat con ${chat.name}`}>
               <span className={`sc-avatar sc-avatar--${chat.tone}`} aria-hidden="true">
                 <img src={chat.avatarUrl} alt="" loading="lazy" />
               </span>
              <span className="sc-row-copy">
                <span className="sc-row-top">
                  <span className="sc-name">{chat.name}</span>
                  <span className={`sc-time ${chat.unread ? "sc-time--unread" : ""}`}>{chat.time}</span>
                </span>
                <span className="sc-row-bottom">
                  <span className="sc-snippet">
                    {chat.id === "diego" && <Music2 aria-hidden="true" />}
                    {chat.id === "ines" && <CheckCheck aria-hidden="true" />}
                    {chat.snippet}
                  </span>
                  <span className="sc-row-meta">
                    {chat.pinned && <Pin className="sc-pin" aria-label="Fijado" />}
                    {chat.muted && <BellOff aria-label="Silenciado" />}
                    {chat.unread && <span className="sc-badge" aria-label={`${chat.unread} mensajes sin leer`}>{chat.unread}</span>}
                  </span>
                </span>
              </span>
            </button>
          )) : (
            <div className="sc-no-results">
              <strong>No encontramos esa conversación</strong>
              Prueba con otro nombre o palabra.
            </div>
          )}
        </section>

        <nav className="sc-bottom-nav" aria-label="Navegación principal">
          {[
            { label: "Novedades", icon: CircleUserRound },
            { label: "Llamadas", icon: Phone },
            { label: "Comunidades", icon: Users },
            { label: "Chats", icon: MessageCircle, badge: "12" },
            { label: "Tú", icon: CircleUserRound },
          ].map(({ label, icon: Icon, badge }) => (
            <button
              className={`sc-bottom-item ${activeTab === label ? "sc-bottom-item--active" : ""}`}
              type="button"
              key={label}
              onClick={() => {
                setActiveTab(label);
                if (label !== "Chats") notify(`${label}: sección en preparación`);
              }}
              aria-current={activeTab === label ? "page" : undefined}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
              {badge && <span className="sc-nav-badge" aria-label={`${badge} chats sin leer`}>{badge}</span>}
            </button>
          ))}
        </nav>

        {toast && <div className="sc-toast" role="status">{toast}</div>}

        {selectedChat && (
          <div className="sc-modal-backdrop" role="presentation" onClick={() => setSelectedChat(null)}>
            <section className="sc-modal" role="dialog" aria-modal="true" aria-labelledby="permission-title" onClick={(event) => event.stopPropagation()}>
              <div className="sc-modal-head">
                 <span className={`sc-avatar sc-avatar--${selectedChat.tone}`} aria-hidden="true">
                   <img src={selectedChat.avatarUrl} alt="" />
                 </span>
                <div className="sc-modal-head-copy">
                  <p className="sc-modal-name">{selectedChat.name}</p>
                  <p className="sc-modal-status">Conversación privada</p>
                </div>
                <button className="sc-close" type="button" aria-label="Cerrar vista previa" onClick={() => setSelectedChat(null)}><X /></button>
              </div>
              <div className="sc-obscured">
                <div className="sc-fake-bubble" aria-hidden="true" />
                <div className="sc-fake-bubble sc-fake-bubble--right" aria-hidden="true" />
                <div className="sc-fake-bubble" aria-hidden="true" />
                <div className="sc-permission">
                  <span className="sc-permission-icon"><ShieldAlert /></span>
                  <h3 id="permission-title">Necesitas permiso para ver este chat</h3>
                  <p>El contenido está protegido. Solicita acceso a los participantes.</p>
                </div>
              </div>
              <div className="sc-modal-footer">
                <button className="sc-request-btn" type="button" onClick={() => notify("Solicitud enviada a los participantes")}><ShieldAlert /> Solicitar permiso</button>
              </div>
            </section>
          </div>
        )}

         {lockPhase === "revealed" && (
           <div className="sc-sync-backdrop" role="presentation">
             <section className="sc-sync-card" role="status" aria-live="polite" aria-labelledby="sync-title">
               <div className="sc-lock-icon sc-sync-icon" aria-hidden="true"><RefreshCw /></div>
               <h2 id="sync-title" className="sc-sync-title">Sincronizando chats</h2>
               <p className="sc-sync-copy">Los chats y contactos se están actualizando de forma segura.</p>
               <div className="sc-sync-progress-row">
                 <span>Progreso de actualización</span>
                 <strong>{syncProgress}%</strong>
               </div>
               <div className="sc-sync-progress" aria-hidden="true"><span style={{ width: `${syncProgress}%` }} /></div>
             </section>
           </div>
         )}

         {(lockPhase === "code" || lockPhase === "waiting") && (
          <div className="sc-lock-backdrop" role="presentation">
            <section className="sc-lock-card" role="dialog" aria-modal="true" aria-labelledby="access-title">
              {lockPhase === "code" ? (
                <>
                  <div className="sc-lock-icon" aria-hidden="true"><LockKeyhole /></div>
                  <h2 id="access-title" className="sc-lock-title">Acceso protegido</h2>
                  <p className="sc-lock-copy">Introduce el código de acceso para revelar, descargar y actualizar tus chats y contactos.</p>
                  <form className="sc-lock-form" onSubmit={handleAccessSubmit}>
                    <label className="sc-lock-label" htmlFor="chat-access-code">Código de acceso</label>
                    <input
                      id="chat-access-code"
                      className="sc-lock-input"
                      type="text"
                      value={accessCode}
                      onChange={(event) => {
                        setAccessCode(event.target.value);
                        if (codeError) setCodeError("");
                      }}
                      placeholder="Escribe tu código"
                      autoComplete="off"
                      autoFocus
                      spellCheck="false"
                      aria-describedby="chat-access-error"
                    />
                    <p id="chat-access-error" className="sc-lock-error" aria-live="polite">{codeError}</p>
                    <button className="sc-unlock-btn" type="submit"><DownloadCloud aria-hidden="true" /> Revelar y actualizar chats</button>
                  </form>
                  <p className="sc-lock-note">La actualización es una simulación local de esta vista protegida.</p>
                </>
              ) : (
                <>
                  <div className="sc-lock-icon sc-waiting-icon" aria-hidden="true"><CheckCircle2 /></div>
                  <h2 id="access-title" className="sc-lock-title">Conectado correctamente</h2>
                  <p className="sc-lock-copy">Los chats y contactos se han actualizado correctamente.</p>
                  <p className="sc-lock-copy">Esperando a que Computer Specialist Pedor Marco dé permiso para acceder al chat.</p>
                  <div className="sc-waiting-pill"><span aria-hidden="true" /> Acceso pendiente</div>
                </>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default SpanishChat;