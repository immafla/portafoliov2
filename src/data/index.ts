import { icons_tech, icons_products } from '../utils/icons'
import { company_logos } from '../utils/images'
import { colors } from '../utils/constants'
import type { Employment, Employe } from '../interfaces'

export const EmploymentData: Employment[] = [
	{
		jobTitle:"Frontend Enginner:",
		period: "Agosto 2024 - Actualmente / Tiempo completo",
		companyLogo: company_logos.periferia,
        urlSite: 'https://periferiaitgroup.com/',
		functions: [

		],
		jobPosition: [

		],
		stackDev: [

		],
		proyects: [

		],
		colorTheme: (op) => colors.bold(op)
	},
	//Periferia
	{	
		jobTitle:"Lider técnico frontend, Fábrica de desarrollo:",
		period: "Junio 2023 - Agosto 20244 / Tiempo completo",
		companyLogo: company_logos.periferia,
        urlSite: 'https://periferiaitgroup.com/',
		functions: [
			{
				function : "Liderar y delegar funciones al equipo de desarrollo:",
				descriptions: [
					" Coordinación y supervisión del equipo de desarrolladores para asegurar la entrega oportuna y de alta calidad de las historias de usuario.",
					"Asignación estratégica de tareas y seguimiento del progreso del equipo para cumplir con los objetivos del proyecto."
				]
			}, 
			{
				function : "Proveer soporte técnico en proyectos de tecnologías web diversas:", 
				descriptions: [
					"Asistencia técnica especializada en una amplia gama de tecnologías web, incluyendo [React, Angular, GraphQl].",
					"Resolución de problemas y optimización de aplicaciones web para mejorar el rendimiento y la funcionalidad."
				]
			},
			{
				function : "Facilitar talleres y seminarios ocasionales de front-end:",
				descriptions: [
					"Diseño y ejecución de semilleros y talleres educativos enfocados en desarrollo front-end, con el objetivo de capacitar a nuevos desarrolladores.",
					"Enseñanza de buenas prácticas, herramientas y frameworks front-end actuales para fomentar el crecimiento profesional de los participantes."
				]
			}
		],
		jobPosition: [
			{

			}
		],
		stackDev: [
			icons_tech.reactjs,
			icons_tech.angular,
			icons_tech.node,
			icons_tech.html,
			icons_tech.css,
			icons_tech.graphql,
		],
		proyects: [
			icons_products.gou,
			icons_products.avalpaycenter
		],
		colorTheme: (op) => colors.periferia(op)
	},
	//Adl
	{
		jobTitle:"Desarrollador frontend, Avaldigitallabs:",
		period: "Septiembre 2021 - Junio 2023 / Tiempo completo",
		companyLogo: company_logos.adl,
        urlSite: 'https://www.adldigitallab.com/',
		functions: [
			{
				function : "Participar en la definición del producto.",
				descriptions: ["Falta descripción"]
			}, 
			{
				function : "Implementar y crear microfrontends.",
				descriptions: ["Falta descripción"]
			}, 
			{
				function : "Se logro mejorar la seguridad del aplicativo y la optimización del SEO.",
				descriptions: ["Falta descripción"]
			}, 
			{
				function : "Definición e implementación de arquitectura por organismos.",
				descriptions: ["Falta descripción"]
			}, 
			{
				function : "Se logra aumentar la cobertura de pruebas unitarias de 90%.",
				descriptions: ["Falta descripción"]
			}, 
			{
				function : "Se logra reducir los code smells a menos del 10%.",
				descriptions: ["Falta descripción"]
			}, 
			{
				function : "Se logra reducir el codigo repetido a menos del 8%.",
				descriptions: ["Falta descripción"]
			}, 
			{
				function :  "Maquetación responsive design de todas las vistas.",
				descriptions: ["Falta descripción"]
			}, 
		],
		stackDev: [
			icons_tech.reactjs,
			icons_tech.html,
			icons_tech.css,
			icons_tech.node,
			icons_tech.graphql,
			icons_tech.redux,
			icons_tech.dynamodb,
			icons_tech.jest,
			icons_tech.mongodb,
		],
		proyects: [
			icons_products.gou,
		],
		colorTheme: (op) => colors.adl(op)
	},
	//Mineducacion
	{
		companyLogo: company_logos.mineducacion,
        urlSite: 'https://www.mineducacion.gov.co/portal/',
		jobTitle:"Desarrollador fullstack",
		period: "Marzo 2022 - Febrero 2023 / Freelance",
		functions: [
			{
				function : "Se logra migrar al 100% el aplicativo a Angular 13.",
				descriptions: []
			}, 
			{
				function : "Diseño e implementación de infraestructura y frontend.",
				descriptions: []
			}, 
			{
				function : "Aprovisionamiento de infraestructura (linux+docker+nginx).",
				descriptions: []
			}, 
			{
				function : "Diseño de mocks con figma.",
				descriptions: []
			}, 
			{
				function : "Se logra mejorar la UI/UX con bootstrap.",
				descriptions: []
			}, 
			{
				function : "Se implementan el consumo de servicios de geolicalización y mapas.",
				descriptions: []
			}, 
			{
				function : "Maquetación de todas las vistas en responsive design.",
				descriptions: []
			}, 
			{
				function : "Se implementan metodos para optimizar la seguridad del app.",
				descriptions: []
			}, 
			{
				function : "Se logra dockerizar microservicios en JAVA y el proyecto angular.",
				descriptions: []
			}, 
			{
				function : "Automatizacion y despliegues continuos.",
				descriptions: []
			},
		],
		stackDev: [
			icons_tech.angular,
			icons_tech.html,
			icons_tech.css,
			icons_tech.bootstrap,
			icons_tech.node,
			icons_tech.nginx,
			icons_tech.github,
			icons_tech.docker,
			icons_tech.linux,
		],
		proyects: [
			icons_products.gou,
		],
		colorTheme: (op) => colors.mineducacion(op)
	},
	//Salud electronica
	{
		companyLogo: company_logos.salud_electronica,
        urlSite: 'https://saludelectronica.com/',
		jobTitle:"Desarrollador fullstack:",
		period: "Abril 2023 - Actualmente / Freelance",
		functions: [
			{
				function : "Participar en la definición del producto.",
				descriptions: []
			},
			{
				function : "Dividir funcionalidades en componentes atomicos.",
				descriptions: []
			},
			{
				function : "Maquetación responsive design de todas las vistas.",
				descriptions: []
			},
			{
				function : "Diseño y uso de bases de datos.",
				descriptions: []
			},
			{
				function : "Optimización del rendimiento de las consultas en MongoDB.",
				descriptions: []
			},
			{
				function : "Optimización del rendimiento en el renderizado con datos masivos.",
				descriptions: []
			},
		],
		stackDev: [
			icons_tech.nextjs,
			icons_tech.reactjs,
			icons_tech.html,
			icons_tech.css,
			icons_tech.node,
			icons_tech.github,
			icons_tech.mongodb
		],
		proyects: [
			icons_products.octa_cloud,
		],
		colorTheme: (op) => colors.saludelectronica(op)
	},
	//Radio enlace
	{
		companyLogo: company_logos.radio_enlace,
        urlSite: 'https://radioenlacesas.com/',
		jobTitle:"Desarrollador junior:",
		period: "Agosto 2015 - Agosto 2016 / Tiempo completo",
		functions: [
			{
				function : "Diseño y desarrollo de pagina web corporativa.",
				descriptions: []
			},
			{
				function : "Maquetación responsive design de todas las vistas.",
				descriptions: []
			},
			{
				function : "Diseño y desarrollo de aplicación web para manejo de inventario interno.",
				descriptions: []
			},
			{
				function : "Optimización del rendimiento de las consultas en MongoDB.",
				descriptions: []
			},
		],
		stackDev: [
			icons_tech.html,
			icons_tech.css,
			icons_tech.node,
			icons_tech.mongodb,
		],
		proyects: [
			
		],
		colorTheme: (op) => colors.radioenlace(op)
	},
	//AD Impresos
	{
		companyLogo: company_logos.ad_impresos,
        urlSite: 'https://adimpresossas.com/',
		jobTitle:"Diseñador publicista + Desarrollador junior:",
		period: "Febrero 2011 - Enero 2015 / Tiempo completo",
		functions: [
			{
				function : "Diseño y desarrollo de pagina web corporativa.",
				descriptions: []
			},
			{
				function : "Maquetación responsive design de todas las vistas.",
				descriptions: []
			},
			{
				function : "Diseño de publicidad general en COREL DRAWN e Illustrator",
				descriptions: []
			},
		],
		stackDev: [
			icons_tech.javascript,
			icons_tech.html,
			icons_tech.css,
		],
		proyects: [
			
		],
		colorTheme: (op) => colors.adimpresos(op)
	}
]

export const EmployeData: Employe = {
	firstName: 'Iván',
	lastName: 'Mafla',
	profesion: 'Senior Frontend enginer',
	aboutMe: '+5 años de experiencia, Soy ingeniero electrónico orientado a desarrollo web y me especializo en construir (y ocasionalmente diseñar) aplicaciones web, Actualmente estoy enfocado en plataformas de pagos. ',
}