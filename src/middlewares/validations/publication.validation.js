import { body } from "express-validator";

export const publicationValidation = [
  body("title")
    .isString()
    .withMessage("El título debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El título es obligatorio")
    .isLength({ min: 3, max: 100 })
    .withMessage("El título debe tener entre 3 y 100 caracteres")
    .trim()
    .escape(),

  body("content")
    .isString()
    .withMessage("El contenido debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El contenido es obligatorio")
    .isLength({ min: 10 })
    .withMessage("El contenido debe tener al menos 10 caracteres")
    .trim()
    .escape(),

  body("author")
    .isString()
    .withMessage("El autor debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El autor es obligatorio")
    .isLength({ min: 3, max: 50 })
    .withMessage("El nombre del autor debe tener entre 3 y 50 caracteres")
    .trim()
    .escape(),

  body("image")
    .optional()
    .isString()
    .withMessage(
      "La imagen debe ser una cadena de texto (URL o nombre de archivo)"
    )
    .isURL()
    .withMessage("La imagen debe tener un formato de URL válido")
    .trim(),
];
