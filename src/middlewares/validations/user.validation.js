import { body } from "express-validator";

export const registerValidation = [
  body("username")
    .isString()
    .withMessage("El nombre de usuario debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El nombre de usuario es obligatorio")
    .isLength({ min: 3, max: 30 })
    .withMessage("El nombre de usuario debe tener entre 3 y 30 caracteres")
    .trim()
    .escape(),
  body("email")
    .isEmail()
    .withMessage("El email debe ser válido")
    .isString()
    .withMessage("El email debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El email es obligatorio")
    .normalizeEmail()
    .escape()
    .trim(),
  body("password")
    .isString()
    .withMessage("La contraseña debe ser una cadena de texto")
    .notEmpty()
    .withMessage("La contraseña es obligatoria")
    .isLength({ min: 6 })
    .withMessage("La contraseña debe tener al menos 6 caracteres")
    .trim()
    .escape(),
  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage("El rol debe ser 'user' o 'admin'"),
];

export const loginValidation = [
  body("email").isEmail().withMessage("El email no es válido"),
  body("password").notEmpty().withMessage("La contraseña es obligatoria"),
];
