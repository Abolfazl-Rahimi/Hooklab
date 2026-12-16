import { check } from "express-validator";
export default new (class {
    registerValidator() {
        return [
            check("email").isEmail().withMessage("e-mail is invalid"),
            check("firstname")
                .notEmpty()
                .isLength({ min: 3 })
                .withMessage("name can't be empty(at least three characters)"),
            check("lastname").isLength({ min: 3 }),
            check("password")
                .isLength({ min: 6 })
                .notEmpty()
                .withMessage("password is invalid(atleast 6 characters)"),
        ];
    }
    loginValidatoer() {
        return [
            check("email").isEmail().withMessage("e-mail is invalid"),
            check("password")
                .isLength({ min: 6 })
                .notEmpty()
                .withMessage("password can't be empty(at least 6 characters)"),
        ];
    }
})();
//# sourceMappingURL=auth.validator.js.map