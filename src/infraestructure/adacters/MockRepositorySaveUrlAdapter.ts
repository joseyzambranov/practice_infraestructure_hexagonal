import { CreateUrlDto } from "../../aplication/dtos/inputCreatedUrl"
import { RepositoryCreateUrlShortPorts } from "../../aplication/ports.ts/RepositoryCreateUrlPort"
import { URL } from "../constants/mockValues"
export class MockRepositorySaveUrlAdapter implements RepositoryCreateUrlShortPorts{

GuardarUrl(dto:CreateUrlDto){
    return URL.id
}
}