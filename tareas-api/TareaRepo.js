const pool = require("./db");

class tareasRepo {
  async obtenerTodas() {
    const query = "SELECT * FROM Tareas";
    const { rows } = await pool.query(query);
    return rows;
  }

  async crear(tarea) {
    const query = `
      INSERT INTO Tareas (Nombre, Descripcion)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const values = [tarea.Nombre, tarea.descripcion];
    const { rows } = await pool.query(query, values);
    return rows[0];
  }

  async obtenerPorId(id) {
    const query = "SELECT * FROM Tareas WHERE Id = $1";
    const { rows } = await pool.query(query, [id]);
    return rows[0] || null;
  }

  async actualizarTarea(id) {
    const query = `
      UPDATE Tareas SET EstaCompleta = true
      WHERE Id = $1
      RETURNING *;
    `;
    const { rowCount } = await pool.query(query, [id]);
    return rowCount > 0;
  }

  async eliminarTarea(id) {
    const query = "DELETE FROM Tareas WHERE Id = $1";
    const { rowCount } = await pool.query(query, [id]);
    return rowCount > 0;
  }
}

module.exports = new tareasRepo();