import { Component } from '@angular/core';

@Component({
  selector: 'app-servicio',
  imports: [],
  templateUrl: './servicio.html',
  styleUrl: './servicio.css',
})
export class Servicio {

  servicios = [
    {
      id: 1,
      nombre: "Reparación y Mantenimiento de Computadoras",
      descripcion: "Diagnóstico, limpieza y reparación de laptops y computadoras de escritorio.",
      categoria: "Computación",
      precio: 35,
      tiempo: "24 - 72 hrs"
    },
    {
      id: 2,
      nombre: "Instalación de Sistemas Operativos y Software",
      descripcion: "Instalación de Windows, Linux y programas de oficina y diseño.",
      categoria: "Computación",
      precio: 20,
      tiempo: "2 - 4 hrs"
    },
    {
      id: 3,
      nombre: "Soporte Técnico Remoto",
      descripcion: "Asistencia en línea para resolver problemas de tu equipo de forma remota.",
      categoria: "Computación",
      precio: 15,
      tiempo: "Inmediato"
    },
    {
      id: 4,
      nombre: "Ampliación de Memoria y Almacenamiento",
      descripcion: "Instalación de memorias RAM y discos SSD para mejorar el rendimiento.",
      categoria: "Accesorios",
      precio: 25,
      tiempo: "2 - 4 hrs"
    },
    {
      id: 5,
      nombre: "Configuración de Periféricos",
      descripcion: "Configuración de mouse, teclados, webcams y demás accesorios.",
      categoria: "Accesorios",
      precio: 10,
      tiempo: "1 - 2 hrs"
    },
    {
      id: 6,
      nombre: "Asesoría en Compra de Equipos",
      descripcion: "Te ayudamos a elegir el mejor equipo o accesorio según tus necesidades.",
      categoria: "Accesorios",
      precio: 0,
      tiempo: "Gratis"
    },
    {
      id: 7,
      nombre: "Instalación de Equipos de Audio",
      descripcion: "Instalación y configuración de parlantes y sistemas de sonido.",
      categoria: "Audio",
      precio: 18,
      tiempo: "2 - 3 hrs"
    },
    {
      id: 8,
      nombre: "Configuración de Hogar Inteligente",
      descripcion: "Conexión y configuración de cámaras, bombillas y dispositivos inteligentes.",
      categoria: "Hogar Inteligente",
      precio: 30,
      tiempo: "3 - 5 hrs"
    },
    {
      id: 9,
      nombre: "Instalación de Cámaras de Seguridad",
      descripcion: "Instalación y configuración de cámaras de seguridad WiFi y CCTV.",
      categoria: "Hogar Inteligente",
      precio: 50,
      tiempo: "4 - 8 hrs"
    },
    {
      id: 10,
      nombre: "Garantía Extendida",
      descripcion: "Cobertura adicional para todos nuestros productos adquiridos.",
      categoria: "General",
      precio: 29,
      tiempo: "12 meses"
    }
  ];

}

