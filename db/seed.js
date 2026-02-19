import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const folder1 = await db.query(
    `INSERT INTO folders (name) VALUES ('Villains') RETURNING *`
  );
  const folder2 = await db.query(
    `INSERT INTO folders (name) VALUES ('Allies') RETURNING *`
  );
  const folder3 = await db.query(
    `INSERT INTO folders (name) VALUES ('Gadgets') RETURNING *`
  );
  const villainsId = folder1.rows[0].id;
  const alliesId = folder2.rows[0].id;
  const gadgetsId = folder3.rows[0].id;

  await db.query(`
    INSERT INTO files (name, size, folder_id) VALUES
      ('green_goblin.pdf', 500, ${villainsId}),
      ('doc_ock.pdf', 450, ${villainsId}),
      ('venom.pdf', 600, ${villainsId}),
      ('electro.pdf', 300, ${villainsId}),
      ('vulture.pdf', 350, ${villainsId})
  `
);

  await db.query(`
    INSERT INTO files (name, size, folder_id) VALUES
      ('mary_jane.pdf', 200, ${alliesId}),
      ('aunt_may.pdf', 150, ${alliesId}),
      ('iron_man.pdf', 800, ${alliesId}),
      ('nick_fury.pdf', 700, ${alliesId}),
      ('miles_morales.pdf', 650, ${alliesId})
  `
);

  await db.query(`
    INSERT INTO files (name, size, folder_id) VALUES
      ('web_shooter.pdf', 900, ${gadgetsId}),
      ('spider_tracer.pdf', 100, ${gadgetsId}),
      ('web_fluid.pdf', 400, ${gadgetsId}),
      ('spider_signal.pdf', 250, ${gadgetsId}),
      ('suit_upgrade.pdf', 1200, ${gadgetsId})
  `);
}