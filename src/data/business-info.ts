/**
 * Información de negocio centralizada para Femm tribu
 * Fuente única de verdad para datos de empresa, contacto, ubicación y redes sociales
 * Usado en todos los schemas (Organization, Person, LocalBusiness)
 */

export const BUSINESS_INFO = {
	// URLs y contacto
	siteUrl: "https://femmtribu.es",
	email: "info@femmtribu.es",
	phone: (() => {
		const number = import.meta.env.WHATSAPP_NUMBER || "640912048"
		return number.startsWith("+") ? number : `+34${number}`
	})(),

	// Dirección física
	address: {
		locality: "Valencia",
		region: "Comunidad Valenciana",
		country: "ES",
	},

	// Redes sociales
	socialLinks: [
		import.meta.env.INSTRAGRAM_URL,
		import.meta.env.TIKTOK_URL,
		import.meta.env.WHATSAPP_COMMUNITY_URL,
	],

	// Imágenes corporativas
	images: {
		logo: "/favicon.svg",
		ogImage: "/images/og-hands-together.webp",
		founderPortrait: "/images/about-me/mery-portrait.jpg",
	},

	// Información del fundador/profesional
	founder: {
		name: "María Belenguer",
		givenName: "María",
		familyName: "Belenguer",
		jobTitle: "Matrona",
		description:
			"Matrona especializada en acompañamiento integral a mujeres en todas las etapas de su vida. Combina ciencia, espiritualidad y autocuidado para ofrecer atención personalizada en lactancia, embarazo, parto, menopausia y salud hormonal.",
		expertise: [
			"Lactancia Materna",
			"Preparación al Parto",
			"Menopausia",
			"Salud Hormonal Femenina",
			"Ciclo Menstrual",
			"Suelo Pélvico",
			"Salud Sexual Femenina",
			"Consulta Preconcepcional",
			"Posparto",
		],
		/** Titulación publicada en /sobre-mi. */
		credentials: [
			{ name: "Grado en Enfermería", by: "Escuela de Enfermería La Fe" },
			{
				name: "Especialidad en Enfermería Obstétrico-Ginecológica (Matrona)",
				by: "Hospital Can Misses de Ibiza",
			},
			{ name: "Máster en Lactancia Materna Avanzada", by: "IFSES" },
			{ name: "Instructora de Barre", by: "The Barre Lab" },
		],
	},

	// Horarios de atención
	openingHours: {
		specification: [
			{
				days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
				opens: "08:30",
				closes: "20:00",
			},
		],
		simple: "Mo-Fr 08:30-20:00", // Formato simple para Organization schema
	},

	// Métodos de pago
	paymentMethods: ["Cash", "Credit Card", "Bank Transfer"],

	// Rango de precios
	priceRange: "€€",
}

/** Enlace a WhatsApp, con mensaje ya escrito si se indica. */
export function getWhatsAppUrl(message?: string) {
	const base = `https://wa.me/${BUSINESS_INFO.phone.replace("+", "")}`
	return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/**
 * Helper para obtener la dirección en formato Schema.org
 */
export function getSchemaAddress() {
	return {
		"@type": "PostalAddress",
		"addressLocality": BUSINESS_INFO.address.locality,
		"addressRegion": BUSINESS_INFO.address.region,
		"addressCountry": BUSINESS_INFO.address.country,
	}
}

/**
 * Helper para obtener URLs completas de imágenes
 */
export function getImageUrls(site: string) {
	const siteUrl = site.replace(/\/$/, "")
	return {
		logo: `${siteUrl}${BUSINESS_INFO.images.logo}`,
		ogImage: `${siteUrl}${BUSINESS_INFO.images.ogImage}`,
		founderPortrait: `${siteUrl}${BUSINESS_INFO.images.founderPortrait}`,
	}
}
