export default class Controller {
    constructor() { }
    response({ res, message = "", status = "successful", data = {}, code = 200, }) {
        res.status(code).json({
            code,
            message,
            data,
        });
    }
}
//# sourceMappingURL=controller.js.map