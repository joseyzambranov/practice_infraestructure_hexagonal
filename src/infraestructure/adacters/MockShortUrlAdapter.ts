import { CreateUrlDto } from "../../aplication/dtos/inputCreatedUrl";
import { crearUrlShortPorts } from "../../aplication/ports.ts/createUrlShortPort"
import { URL } from "../constants/mockValues";
export class MockShortUrlAdapter implements crearUrlShortPorts{
    createUrlCorta(dto:CreateUrlDto){
        return URL.urlCorta;
}

}