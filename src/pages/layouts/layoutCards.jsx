"use client";

import { div, p } from 'framer-motion/client';
import React, {useEffect, useRef, useState} from 'react';

export const LayoutCards = () => {
    const[current, setCurrent] = useState<Card | null>(null);
    return (
     <div className = "py-10 bg-gray-100 min-h-screen relative">
        {current && <div className = "h-[600px] fixed inset-0 z-20 m-auto bg-white w-72 rounded-2xl border border-neutral-200 p-4">
            <img src={current.src}
             alt={current.title} 
             className = "w-full aspect-square rounded-xl" 
             />
             <div className = "flex flex-col justify-between items-start">
                <div className = "flex items-start justify-between bg-red-500 w-full gap-2">

                </div>
             </div>
            </div>}
        <div className = "max-w-lg mx-auto flex flex-col gap-10">
         {cards.map((card, idx) => (

         <button
           onClick = {() => setCurrent(card)}
         key = {card.title} className = "p-4 rounded-lg cursor-pointer flex justify-between items-center bg-white border border-neutral-200">
            <div className = "flex gap-4 items-center">
            <img src = {card.src} alt = {card.title} className = "h-14 aspect-square rouned-xl"/>
            <div className = "flex flex-col items-start gap-2">
             <h2 className = "font-bold text-xs tracking-tight text-black">{current.title}</h2>
             <p className = "text-[10px] text-neutral-500">
                {current.description}
             </p>
               </div>
               <link href={current.ctaLink} className = "px-2 py-1 bg-green-500 rounded-full text-white text-xs">
                {current.ctaText}
               </link>
              </div>
              <div className = "px-2 py-1 bg-green-500 rounded-full text-white text-xs">
               {card.ctaText}
              </div>
              <div className = "h-40 overflow-auto">
                {current.}
              </div>
         </button>))}
        </div>
     </div>
  ); 
};

type Card = {
    description: string;
    title: String;
    src: String;
    ctaText: String;
    ctaLink: String;
    content: () => React.ReactNode;
};

const cards: Card[] = [
    {
        description: "Lana Del Rey",
        title: "Summertime Sadness",
        src: "https://assets.aceternity.com/demos/lana-del-rey.jpeg",
        ctaText: "Play",
        ctaLink: "https://ui.aceternity.com/templates",
        content: () => {
            return (
                <p className = "text-[10px] text-neutral-500">
                  Elizabeth Woolridge Grant (born June 21, 1985), known professionally as Lana Del Rey, is an American singer-songwriter. Her music is noted for its melancholic exploration of glamor and romance, with frequent references to pop culture and 1950s–1970s Americana.[2] She is the recipient of various accolades, including an MTV Video Music Award, three MTV Europe Music Awards, two Brit Awards, two Billboard Women in Music awards and a Satellite Award, in addition to nominations for eleven Grammy Awards and a Golden Globe Award.
                </p>
            )
        }

    },
    {
        description: "Babbu Maan",
        title: "Mitran Di Chhatri",
        src: "https://assets.aceternity.com/demos/babbu-maan.jpeg",
        ctaText: "Play",
        ctaLink: "https://ui.aceternity.com/templates",
        content: () => {
            return (
                <p className = "text-[10px] text-neutral-500">
                   Led Zeppelin were an English rock band formed in London in 1968. The band comprised vocalist Robert Plant, guitarist Jimmy Page, bassist-keyboardist John Paul Jones and drummer John Bonham. With a heavy, guitar-driven sound and drawing from influences including blues and folk music, Led Zeppelin are cited as a progenitor of hard rock and heavy metal. They significantly influenced the music industry, particularly in the development of album-oriented rock and stadium rock.
                </p>
            )
        }
    },
    {
        description: "Metallica",
        title: "For whom the Bell Tolls",
        src: "https://assets.aceternity.com/demos/metallica.jpeg",
        ctaText: "Play",
        ctaLink: "https://ui.aceternity.com/templates",
        content: () => {
            return (
                <p className = "text-[10px] text-neutral-500">
                   Led Zeppelin were an English rock band formed in London in 1968. The band comprised vocalist Robert Plant, guitarist Jimmy Page, bassist-keyboardist John Paul Jones and drummer John Bonham. With a heavy, guitar-driven sound and drawing from influences including blues and folk music, Led Zeppelin are cited as a progenitor of hard rock and heavy metal. They significantly influenced the music industry, particularly in the development of album-oriented rock and stadium rock.
                </p>
            )
        }
    },
    {
        description: "Led Zeppelin",
        title: "Stairway To Heaven",
        src: "https://assets.aceternity.com/demos/led-zeppelin.jpeg",
        ctaText: "Play",
        ctaLink: "https://ui.aceternity.com/templates",
        content: () => {
            return (
                <p className = "text-[10px] text-neutral-500">
                   Led Zeppelin were an English rock band formed in London in 1968. The band comprised vocalist Robert Plant, guitarist Jimmy Page, bassist-keyboardist John Paul Jones and drummer John Bonham. With a heavy, guitar-driven sound and drawing from influences including blues and folk music, Led Zeppelin are cited as a progenitor of hard rock and heavy metal. They significantly influenced the music industry, particularly in the development of album-oriented rock and stadium rock.
                </p>
            )
        }
    },
    {
        description: "Mustafa Zahid",
        title: "Toh Phir Aao",
        src: "https://assets.aceternity.com/demos/toh-phir-aao.jpeg",
        ctaText: "Play",
        ctaLink: "https://ui.aceternity.com/templates",
        content: () => {
            return (
                <p className = "text-[10px] text-neutral-500">
                   Led Zeppelin were an English rock band formed in London in 1968. The band comprised vocalist Robert Plant, guitarist Jimmy Page, bassist-keyboardist John Paul Jones and drummer John Bonham. With a heavy, guitar-driven sound and drawing from influences including blues and folk music, Led Zeppelin are cited as a progenitor of hard rock and heavy metal. They significantly influenced the music industry, particularly in the development of album-oriented rock and stadium rock.
                </p>
            )
        }
    }
]
