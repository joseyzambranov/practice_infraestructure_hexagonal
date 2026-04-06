import * as z from "zod";
 export const ResponseUrl = z.object({
    urlLarge:z.string(),
    urlCorta: z.string(),
    id:z.string()
    
})


export type ResponseUrlDto = z.infer<typeof ResponseUrl>;