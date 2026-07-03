
import { pool } from "@/lib/db";

export async function GET() {
  try {
    const resultado = await pool.query("SELECT * FROM entidades");

    return Response.json(resultado.rows);
  } catch (error) {
    return Response.json(
      { error: "Error al consultar la base de datos" },
      { status: 500 }
    );
  }
}