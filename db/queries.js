import db from "#db/client";

export async function getFiles() {
  const result = await db.query(`
    SELECT files.*, folders.name AS folder_name
    FROM files
    JOIN folders ON files.folder_id = folders.id
  `);
  return result.rows;
}

export async function getFolders() {
  const result = await db.query(`
    SELECT * FROM folders
  `);
  return result.rows;
}

export async function getFolderById(id) {
  const folderResult = await db.query(`
    SELECT folders.*, json_agg(files.*) AS files
    FROM folders
    LEFT JOIN files ON files.folder_id = folders.id
    WHERE folders.id = $1
    GROUP BY folders.id
  `, [id]);
  return folderResult.rows[0];
}

export async function createFile(folder_id, name, size) {
  const result = await db.query(`
    INSERT INTO files (name, size, folder_id)
    VALUES ($1, $2, $3)
    RETURNING *
  `, [name, size, folder_id]);
  return result.rows[0];
}