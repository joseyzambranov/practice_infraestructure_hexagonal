import { AppError } from "./AppError";

export class InternalError extends AppError {
    constructor(message: string = 'Internal server error'){
        super(500,'INTERNAL_ERROR',message)
    }
}