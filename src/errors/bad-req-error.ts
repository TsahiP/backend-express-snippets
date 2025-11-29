import { CustomError } from "./custom-error";

export class BadRequestError extends CustomError {
    statusCode = 400
    constructor(public message: string) {
        super(message);
        // this line allways will be here because we extends Error
        Object.setPrototypeOf(this, BadRequestError.prototype)
    }
    serializeErrors() {
        return [{ message: this.message }];
    }
}
