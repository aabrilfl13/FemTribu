import { useEffect, useState } from "react"

import { fetchUser, getCachedUser, type AuthState, type CachedUser } from "@/lib/auth-client"

interface MobileMenuAuthProps {
	initialUser?: CachedUser | null
}

export default function MobileMenuAuth({ initialUser }: MobileMenuAuthProps) {
	// Seed from server user / session cache / undefined — see UserNav for the
	// full rationale. Static nav shell + client-cached auth = no logged-out flash.
	const [user, setUser] = useState<AuthState>(initialUser)

	useEffect(() => {
		if (initialUser === undefined) {
			const cached = getCachedUser()
			if (cached !== undefined) setUser(cached)
		}
		fetchUser().then(setUser)
	}, [])

	const row = "border-cream/20 mt-2 flex min-h-12 border-t pt-1 items-center"

	// First visit, state unknown: keep the row's height, show no login links yet.
	if (user === undefined) return <div className={row} aria-hidden="true" />

	if (!user) {
		return (
			<div className={`${row} justify-center gap-3`}>
				<a href="/auth/login" className="flex min-h-12 items-center underline underline-offset-4">
					Iniciar sesión
				</a>
				<span aria-hidden="true">·</span>
				<a
					href="/auth/register"
					className="flex min-h-12 items-center underline underline-offset-4"
				>
					Crear cuenta
				</a>
			</div>
		)
	}

	const displayName = user.displayName || user.email?.split("@")[0] || "Usuario"
	const initials = displayName
		.split(" ")
		.map((n: string) => n[0])
		.join("")
		.toUpperCase()
		.slice(0, 2)

	return (
		<div className={`${row} justify-between gap-4`}>
			<a href="/perfil" className="flex min-h-12 min-w-0 items-center gap-3">
				<span
					className="bg-cream text-forest flex size-9 shrink-0 items-center justify-center rounded-full text-sm max-[359px]:hidden"
					aria-hidden="true"
				>
					{initials}
				</span>
				<span className="underline underline-offset-4">Mi perfil</span>
			</a>
			<a href="/cursos" className="flex min-h-12 items-center underline underline-offset-4">
				Mis cursos
			</a>
			<a href="/auth/logout" className="flex min-h-12 items-center underline underline-offset-4">
				Cerrar sesión
			</a>
		</div>
	)
}
