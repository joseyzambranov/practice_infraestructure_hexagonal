import { ResponseUrlDto } from "../src/aplication/dtos/outputCreateUrl";
import { CreateUrlShortUseCase } from "../src/aplication/use-case/createUrlShort.use-case";
import { ValidationError } from "../src/domain/exceptions/ValidationError";
import { MockShortUrlAdapter } from "../src/infraestructure/adacters/MockShortUrlAdapter";
import { MockRepositorySaveUrlAdapter } from "../src/infraestructure/adacters/MockRepositorySaveUrlAdapter";
import { URL, URL_ERROR } from "../src/infraestructure/constants/mockValues";

test('should return a short url', () => {
    const cortador = new MockShortUrlAdapter();
    const repositorie = new MockRepositorySaveUrlAdapter();
    const useCase = new CreateUrlShortUseCase(cortador,repositorie)
    const result:ResponseUrlDto = useCase.orquestador(URL)
    expect(result.urlLarge).toBe(URL.urlLarge)
    expect(result.urlCorta).toBe(URL.urlCorta)
    expect(result.id).toBe(URL.id)
})

test('should return a short url error', () => {
    const cortador = new MockShortUrlAdapter();
    const repositorie = new MockRepositorySaveUrlAdapter();
    const useCase = new CreateUrlShortUseCase(cortador,repositorie);
    expect(() => useCase.orquestador(URL_ERROR)).toThrow(ValidationError)

})