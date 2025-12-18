'use client';
import Navbar from "./Navbar";
import { FaDownload } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa";
import Image from 'next/image';

import Next from "@/public/nextjs-icon-svgrepo-com.svg";
import React from "@/public/react-svgrepo-com.svg";
import Node from "@/public/node-js-svgrepo-com.svg";
import Tailwind from "@/public/tailwind-css-icon.svg";
import PostGres from "@/public/postgresql-logo-svgrepo-com.svg";
import Git from "@/public/git-svgrepo-com.svg";



export default function Hero() {
    return <div className="flex flex-col justify-start items-center gap-13">
        <Navbar />
        <section className="flex items-center justify-center px-4 h-full w-full">
            <div className="flex items-start justify-between w-full">
                <div className="flex flex-col items-start justify-center gap-5">
                    <p className="text-4xl font-semibold">Mbata Lawrence Chibuzor</p>
                    <p className="text-lg"><span className="border-t border-gray-300 my-4"></span>Web Developer</p>
                    <p className="text-sm">Building scalable systems and intuitive interfaces <br /> end-to-end web development with <br />modern technologies</p>

                    <div className="border border-gray-600 w-fit px-1.5 py-2 rounded-sm flex items-center justify-center gap-2">
                        <p className="text-xs">Download CV</p>
                        <FaDownload size={10}/>
                    </div>
                </div>
                <div className="flex flex-col items-end justify-start gap-7">
                    <div className="flex flex-col items-end justify-start gap-1">
                        <p className="text-xl font-bold">07+</p>
                        <p className="text-xs">Years of experience</p>
                    </div>
                    <div className="flex flex-col items-end justify-start gap-1">
                        <p className="text-xl font-bold">100+</p>
                        <p className="text-xs">Years of experience</p>
                    </div>
                    <div className="flex flex-col items-end justify-start gap-1">
                        <p className="text-xl font-bold">05+</p>
                        <p className="text-xs">Frameworks</p>
                    </div>
                </div>
            </div>
        </section>
        <div className="flex items-center justify-between w-full px-4">
            <div className="flex items-center justify-center gap-5">
                <FiInstagram size={15}/>
                <FaGithub size={15}/>
                <FaLinkedin size={15}/>
                <FaDiscord size={15}/>
            </div>
            <div className="flex items-center justify-center gap-5">
                <Image src={Next} width={15} height={15} alt="stack images" className="object-cover"/>
                <Image src={React} width={15} height={15} alt="stack images" className="object-cover"/>
                <Image src={Node} width={15} height={15} alt="stack images" className="object-cover"/>
                <Image src={Tailwind} width={15} height={15} alt="stack images" className="object-cover"/>
                <Image src={PostGres} width={15} height={15} alt="stack images" className="object-cover"/>
                <Image src={Git} width={15} height={15} alt="stack images" className="object-cover"/>
            </div>
        </div>
    </div>
};
