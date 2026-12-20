/**
 * Logos de tecnologías descargados de https://svgl.app (public/img/skills).
 * La clave es el nombre que aparece en src/content/about/*.md, sin lo que va entre paréntesis
 * (por ejemplo "AWS (aprendiendo)" usa el logo de "AWS").
 * "dark" es opcional: se usa cuando el logo original no se ve bien sobre fondo oscuro.
 */
export const skillLogos: Record<string, { light: string; dark?: string }> = {
	"C#": { light: "/img/skills/csharp.svg" },
	".NET": { light: "/img/skills/dotnet.svg" },
	NestJS: { light: "/img/skills/nestjs.svg" },
	React: { light: "/img/skills/react_light.svg", dark: "/img/skills/react_dark.svg" },
	TypeScript: { light: "/img/skills/typescript.svg" },
	Astro: { light: "/img/skills/astro-icon-light.svg", dark: "/img/skills/astro-icon-dark.svg" },
	"Tailwind CSS": { light: "/img/skills/tailwindcss.svg" },
	Vue: { light: "/img/skills/vue.svg" },
	Bootstrap: { light: "/img/skills/bootstrap.svg" },
	GraphQL: { light: "/img/skills/graphql.svg" },
	MySQL: { light: "/img/skills/mysql-icon-light.svg", dark: "/img/skills/mysql-icon-dark.svg" },
	"SQL Server": { light: "/img/skills/sql-server.svg" },
	PostgreSQL: { light: "/img/skills/postgresql.svg" },
	Prisma: { light: "/img/skills/prisma.svg", dark: "/img/skills/prisma_dark.svg" },
	MongoDB: {
		light: "/img/skills/mongodb-icon-light.svg",
		dark: "/img/skills/mongodb-icon-dark.svg",
	},
	Redis: { light: "/img/skills/redis.svg" },
	Jest: { light: "/img/skills/jest.svg" },
	GitHub: { light: "/img/skills/github_light.svg", dark: "/img/skills/github_dark.svg" },
	AWS: { light: "/img/skills/aws_light.svg", dark: "/img/skills/aws_dark.svg" },
	Docker: { light: "/img/skills/docker.svg" },
	Git: { light: "/img/skills/git.svg" },
}
