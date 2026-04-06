import { AppError } from "../domain/exceptions/AppError";

export const errorMiddleware = (handler:Function) =>{
    return async (event:any) => {
        try {
            const result = await handler(event)
            return {
                statusCode: 200,
                body: result.body
}
        } catch (error) {
            if(error instanceof AppError){
                return {
                    statusCode: error.statusCode,
                    body: JSON.stringify({
                        success:false,
                        error:{
                            code:error.code,
                            message: error.message,
                            detail:error.details
                        }
                    })
                }
            }
                
            console.log('Unexpected error: ',error);
            return {
                statusCode: 500,
                body: JSON.stringify({
                    success:false,
                    error:{
                        code:'INTERNAL_ERROR',
                        message: 'Unexpected error',
                    }
                })
            }
        }
        
    }
}