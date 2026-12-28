import { body } from "express-validator";
export default {
    createValidator() {
        return [
            body("name")
                .trim()
                .notEmpty()
                .withMessage("give your endpoint a name")
                .isLength({ max: 40 })
                .withMessage("endpoint most be at most 40 characters"),
        ];
    },
};
//# sourceMappingURL=endpoint.validator.js.map