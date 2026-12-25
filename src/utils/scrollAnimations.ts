/**
 * Scroll-triggered animations utility
 * Animates elements as they enter the viewport, once per element.
 *
 * Content is never hidden while it waits: crawlers, AI browsers and full-page
 * renders that do not scroll must still see the whole page.
 */

export function initScrollAnimations() {
	// Configuration
	const observerOptions = {
		root: null, // Use viewport as root
		rootMargin: "0px",
		threshold: 0, // Fire at the very edge, before the element can be read
	}

	// Find all elements with data-animate attribute
	const animatedElements = document.querySelectorAll("[data-animate]")

	if (animatedElements.length === 0) return

	// Create Intersection Observer
	const observer = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				const element = entry.target as HTMLElement
				const animationClass = element.dataset.animate

				if (animationClass) {
					// Add the animation class
					element.classList.add(animationClass)

					// Optionally add custom duration if specified
					if (element.dataset.animateDuration) {
						element.style.animationDuration = element.dataset.animateDuration
					}

					// Optionally add custom delay if specified
					if (element.dataset.animateDelay) {
						// Check if mobile (screen width < 768px)
						const isMobile = window.innerWidth < 768
						if (isMobile) {
							// Set 100ms delay for all animated elements on mobile
							element.style.animationDelay = "100ms"
						} else {
							// Use the specified delay for desktop
							element.style.animationDelay = element.dataset.animateDelay
						}
					}

					// Stop observing this element (animation only plays once)
					observer.unobserve(element)
				}
			}
		})
	}, observerOptions)

	// Observe all animated elements
	animatedElements.forEach((element) => {
		// Already on screen at load: leave it alone, animating it would only flash
		if (element.getBoundingClientRect().top < window.innerHeight) return
		observer.observe(element)
	})
}
