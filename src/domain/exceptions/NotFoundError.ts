import { AppError } from "./AppError";

export class NotFoundError extends AppError{
    constructor(message:string){
        super(404,'NOT_FOUND_ERROR', message)
    }
}