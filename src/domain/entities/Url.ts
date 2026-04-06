import { url } from "inspector";
import { ValidationError } from "../exceptions/ValidationError";

export interface UrlProps {
    id?:string;
    urlLarge: string;
    urlCorta?: string;
}

export class Url {
    
    private _id?:string;
    private _urlLarge: string;
    private _urlCorta?: string;
 
    private constructor(props: UrlProps){
        this._id = props.id;
        this._urlLarge = props.urlLarge;
        this._urlCorta = props.urlCorta;
    }

    public static create(url: UrlProps): Url {
        if(!url.urlLarge){
            throw new ValidationError("url es requerido")
        }
        if(url.urlLarge.length < 3){
        throw new ValidationError("url demaciado corta")
        }

        if(url.urlLarge.length > 30){       
            throw new ValidationError("url demaciado larga")
        }

        return new Url({
            id:undefined,
            urlLarge: url.urlLarge,
            urlCorta:undefined,
        })
    }

    public static reconstitute(props:UrlProps):Url{
        return new Url(props)
    }

    get id():string | undefined{
        return this._id;
    }
    get urlLarge():string{
        return this._urlLarge;
    }
    get urlCorta():string | undefined{
        return this._urlCorta;
    }

    public setUrlCorta(urlCorta:string):void{
        this._urlCorta = urlCorta;
    }

    public setId(id:string):void{
        this._id = id;
    }

    public toObject(): UrlProps{
        return {
            id: this._id,
            urlLarge: this._urlLarge,
            urlCorta: this._urlCorta    
        }
    }


}