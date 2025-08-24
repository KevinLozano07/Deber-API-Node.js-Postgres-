const express = require("express");
const tareasRepo = require("./TareaRepo");
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const app = express();
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Tareas API",
      version: "1.0.0",
      description: "API para gestionar tareas (Node.js + PostgreSQL)",
    },
    servers: [
      { url: "http://localhost:3000" }
    ],
  },
  apis: ["./server.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * /tareas:
 *   get:
 *     summary: Obtener todas las tareas
 *     responses:
 *       200:
 *         description: Lista de tareas
 */
app.get("/tareas", async (req, res) => {
  const tareas = await tareasRepo.obtenerTodas();
  res.json(tareas);
});

/**
 * @swagger
 * /tareas/{id}:
 *   get:
 *     summary: Obtener tarea por id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Una tarea
 *       404:
 *         description: No encontrada
 */
app.get("/tareas/:id", async (req, res) => {
  const tarea = await tareasRepo.obtenerPorId(req.params.id);
  if (!tarea) return res.status(404).send("No encontrada");
  res.json(tarea);
});

/**
 * @swagger
 * /tareas:
 *   post:
 *     summary: Crear una nueva tarea
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *     responses:
 *       201:
 *         description: Tarea creada exitosamente
 */
app.post("/tareas", async (req, res) => {
  try {
    const nuevaTarea = await tareasRepo.crear(req.body);
    res.status(201).json(nuevaTarea);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al crear la tarea");
  }
});

/**
 * @swagger
 * /tareas/{id}:
 *   put:
 *     summary: Marcar tarea como completada
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tarea actualizada
 *       404:
 *         description: No encontrada
 */
app.put("/tareas/:id", async (req, res) => {
  try {
    const actualizada = await tareasRepo.actualizarTarea(req.params.id);
    if (!actualizada) return res.status(404).send("No encontrada");
    res.send("Tarea actualizada correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al actualizar la tarea");
  }
});


/**
 * @swagger
 * /tareas/{id}:
 *   delete:
 *     summary: Eliminar tarea por id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tarea eliminada
 *       404:
 *         description: No encontrada
 */
app.delete("/tareas/:id", async (req, res) => {
  try {
    const eliminada = await tareasRepo.eliminarTarea(req.params.id);
    if (!eliminada) return res.status(404).send("No encontrada");
    res.send("Tarea eliminada correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al eliminar la tarea");
  }
});

app.listen(3000, () => {
  console.log("Swagger en http://localhost:3000/api-docs");
});