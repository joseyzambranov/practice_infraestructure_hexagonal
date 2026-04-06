import { CreateUrlDto } from "../../aplication/dtos/inputCreatedUrl";
import { RepositoryCreateUrlShortPorts } from "../../aplication/ports.ts/RepositoryCreateUrlPort";

export class MockRepositorieGuardarSqlAdapter implements RepositoryCreateUrlShortPorts {
    GuardarUrl(dto:CreateUrlDto): any {
        return "id-repositorio-sql"
    }
}