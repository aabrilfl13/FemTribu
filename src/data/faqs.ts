/**
 * Preguntas frecuentes para la homepage
 * Estas FAQs generan rich snippets en Google (FAQ Schema)
 * Enfocadas en las búsquedas más comunes sobre matronas y salud femenina
 */

export interface FAQ {
	question: string
	answer: string
}

export const HOME_FAQS: FAQ[] = [
	{
		question: "¿Quién atiende las consultas?",
		answer:
			"Las consultas las atiende María Belenguer, matrona y fundadora de Femm tribu. Es enfermera especialista en obstetricia y ginecología, tiene un máster en lactancia materna avanzada y es instructora de Barre.",
	},
	{
		question: "¿Cuánto cuesta una consulta con la matrona?",
		answer:
			"Cada consulta individual cuesta 50€ y dura 60 minutos, sea de embarazo, lactancia, preconcepción, salud hormonal o menopausia. El pack Conoce tu Ciclo cuesta 120€ por 3 meses, las clases de FemmBarre Maternity 35€ al mes y la colocación de pendientes para bebés 60€.",
	},
	{
		question: "¿Las consultas son online o presenciales?",
		answer:
			"Las dos cosas. Puedes venir a la consulta en Valencia o hacerla por videollamada desde cualquier lugar de España. La consulta de menopausia y el pack Conoce tu Ciclo son solo online, y los pendientes para bebés, solo en Valencia.",
	},
	{
		question: "¿Cómo puedo reservar una cita?",
		answer:
			"Escríbeme por WhatsApp o elige día y hora en el calendario online. Si no sabes qué servicio necesitas, la primera llamada, de 15 minutos, es gratuita.",
	},
	{
		question: "¿En qué momento del embarazo debo empezar la preparación al parto?",
		answer:
			"Lo ideal es comenzar la preparación al parto entre las semanas 28 y 32 de gestación, aunque nunca es tarde para empezar. Trabajamos la fisiología del parto, técnicas de respiración y movilidad, gestión del miedo y también preparamos el posparto.",
	},
	{
		question: "¿Cuándo debería consultar a una matrona por problemas de lactancia?",
		answer:
			"Lo antes posible. Si sientes dolor al amamantar, tienes grietas, tu bebé no gana peso o simplemente tienes dudas, consulta cuanto antes. También te ayudo con el destete, el banco de leche y la lactancia mixta.",
	},
	{
		question: "¿La menopausia también la trata una matrona?",
		answer:
			"Sí. Las matronas estamos formadas para acompañar a la mujer en todas sus etapas, incluida la menopausia. En Femm tribu vemos los síntomas, la salud sexual, el suelo pélvico, la nutrición y los hábitos, sin tabúes.",
	},
]
