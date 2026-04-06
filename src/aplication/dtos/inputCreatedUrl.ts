import * as z from "zod";

export const CreateUrl = z.object({
    urlLarge: z.string()
    .min(3,"Url muy corta")
    .max(20,"Url muy larga")
})

export type CreateUrlDto = z.infer<typeof CreateUrl>;