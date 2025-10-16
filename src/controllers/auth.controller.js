import { UserModel } from "../models/user.model.js";
import { generateToken } from "../utils/jwt.util.js";
import { hashPassword, comparePassword } from "../helpers/bcryp.helper.js";

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const userLog = await UserModel.findOne({ email });

    if (!userLog) {
      return res.status(401).json({ message: "Credenciales inválidas" });
    }

    // Comparar contraseña hasheada
    const contraseñaCorrecta = await comparePassword(
      password,
      userLog.password
    );

    if (!contraseñaCorrecta) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    // Generar token
    const token = generateToken({
      id: userLog._id,
      username: userLog.username,
      email: userLog.email,
    });

    return res.json({
      message: "Login exitoso",
      token,
      user: {
        id: userLog._id,
        username: userLog.username,
        email: userLog.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error al iniciar sesión", error });
  }
};

export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "El email ya está registrado" });
    }

    // Hashear contraseña antes de guardar
    const hashedPassword = await hashPassword(password);

    const newUser = await UserModel.create({
      username,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Usuario registrado exitosamente",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Error al registrar usuario", error });
  }
};

export const profile = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    return res.json({ user });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error al obtener perfil", error });
  }
};

export const logout = (req, res) => {
  return res.json({ message: "Logout exitoso (token eliminado del cliente)" });
};
