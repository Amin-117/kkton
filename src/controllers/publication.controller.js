import { Publication } from "../models/publication.model.js";

// 🟢 Crear una publicación
export const createPublication = async (req, res) => {
  const { title, content, image } = req.body;
  const author = req.user.id; // Cambiado de username a id

  try {
    const newPublication = await Publication.create({
      title,
      content,
      image,
      author,
    });

    return res.status(201).json({
      msg: "Publicación creada correctamente",
      data: newPublication,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const getAllPublications = async (_req, res) => {
  try {
    const publications = await Publication.find({ deletedAt: null }).populate(
      "author"
    );

    return res.status(200).json({ data: publications });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const getMyPublications = async (req, res) => {
  const username = req.user.username;
  try {
    const myPublications = await Publication.find({
      author: username,
      deletedAt: null,
    });

    return res.status(200).json({ data: myPublications });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const getPublicationById = async (req, res) => {
  const { id } = req.params;

  try {
    const publication = await Publication.findOne({
      _id: id,
      deletedAt: null,
    });

    if (!publication) {
      return res.status(404).json({ msg: "Publicación no encontrada" });
    }

    return res.status(200).json({ data: publication });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const updatePublication = async (req, res) => {
  const { id } = req.params;
  const { title, content, image } = req.body;

  try {
    const publication = await Publication.findById(id);

    if (!publication || publication.deletedAt) {
      return res.status(404).json({ msg: "Publicación no encontrada" });
    }

    if (publication.author !== req.user.id) {
      return res
        .status(403)
        .json({ msg: "No tienes permiso para modificar esta publicación" });
    }

    publication.title = title || publication.title;
    publication.content = content || publication.content;
    publication.image = image || publication.image;
    await publication.save();

    return res.status(200).json({
      msg: "Publicación actualizada correctamente",
      data: publication,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const deletePublication = async (req, res) => {
  const { id } = req.params;

  try {
    if (!id) {
      return res.status(400).json({ msg: "El id es obligatorio" });
    }

    const publication = await Publication.findById(id);

    if (!publication || publication.deletedAt) {
      return res.status(404).json({ msg: "Publicación no encontrada" });
    }

    // Solo el autor puede eliminarla
    if (publication.author !== req.user.username) {
      return res
        .status(403)
        .json({ msg: "No tienes permiso para eliminar esta publicación" });
    }

    publication.deletedAt = new Date();
    await publication.save();

    return res.status(204).json({ msg: "Publicación eliminada correctamente" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};
