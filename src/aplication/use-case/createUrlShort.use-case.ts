import { crearUrlShortPorts } from "../ports.ts/createUrlShortPort";
import { RepositoryCreateUrlShortPorts } from "../ports.ts/RepositoryCreateUrlPort";
import { Url } from "../../domain/entities/Url";
import { CreateUrlDto } from "../dtos/inputCreatedUrl";
import { ResponseUrlDto } from "../dtos/outputCreateUrl";
export class CreateUrlShortUseCase  {

    constructor(private port: crearUrlShortPorts, private repo: RepositoryCreateUrlShortPorts){}
    
    orquestador (dto:CreateUrlDto):ResponseUrlDto {
        try {
            const url = Url.create(dto)
            const urlCorta = this.port.createUrlCorta(url)
            url.setUrlCorta(urlCorta)
            const id = this.repo.GuardarUrl(url)
            url.setId(id)
            const response : ResponseUrlDto = {
                urlLarge: url.urlLarge,
                urlCorta: url.urlCorta!,
                id: url.id!
            }
            return response

        } catch (error) {
            throw error
        }

    }
}