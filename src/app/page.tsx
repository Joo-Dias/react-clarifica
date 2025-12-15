// Bibliotecas
import Image from "next/image";

// Estilos
import styles from "./page.module.css";

// Componentes
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/sections/Hero";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
}
