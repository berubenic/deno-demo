import { drizzle } from 'drizzle-orm/node-postgres'

export const db = drizzle(
	Deno.env.get('DATABASE_URL') as string,
	{
		logger: true,
	},
)
