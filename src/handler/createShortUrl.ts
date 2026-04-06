import { CreateUrlShortUseCase } from "../aplication/use-case/createUrlShort.use-case";
import { MockShortUrlAdapter } from "../infraestructure/adacters/MockShortUrlAdapter";
import { MockRepositorieGuardarSqlAdapter } from "../infraestructure/adacters/MockRepositorySaveUrlSqlAdapter";
import { errorMiddleware } from "./errorHandler";
export async function handler(event:any){
    const body = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
    //const urlLarge = body.urlLarge;
    const cortadorAdapter = new MockShortUrlAdapter();
    const cortadorRepositorieAdapter = new MockRepositorieGuardarSqlAdapter();
    const useCase = new CreateUrlShortUseCase(cortadorAdapter, cortadorRepositorieAdapter);
    const result = useCase.orquestador(body);
    return {
        statusCode: 200,
        body: JSON.stringify({success:true, data:{result}})
    } 
}
export const main = errorMiddleware(handler)
