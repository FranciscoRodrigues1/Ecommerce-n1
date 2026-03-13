const sqlite3 = require("sqlite3");

const { open } = require("sqlite");

const criarBanco = async () => {
  const db = await open({
    filename: "./database.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS produtos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        categoria TEXT,
        quantidade INTEGER,
        preco REAL
    
    )

    
    `);
  console.log("Tabela criada com sucesso");

  await db.exec(`
        INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES
        ("Smartphone Samsung A01", "Eletronico", "20", "2500.00"),
        ("Notebook Lenovo Ideadpad", "Informática", "15", "3000.00")
        
    `);
  console.log("Tabela criada e estoque abastecido");

  const inventario = await db.all(`SELECT * FROM produtos`);

  console.log(inventario);

  const produtoEspecifico = await db.all(
    `SELECT preco FROM produtos WHERE id = 2
    
    `,
  );
  console.log(produtoEspecifico);

  await db.run(`
    UPDATE produtos   --ATualiza produtos
    SET preco = 4500.00 --Definindo que o notebook vai ser 4500.00
    WHERE id = 2  ---Cuidado!! sem o WHERE vai atualizar Todos os produtos
    `);
  console.log("Preco dos Notebook atualizado");

  const produtoAtualizado = await db.get(`
      SELECT * FROM produtos WHERE id =2
      `);
  // console.log.table(produtoAtualizado)

  await db.run(`
        UPDATE produtos 
        SET preco = 5100.23,
        quantidade = 30
        WHERE ID = 2
        
        `);
        
        await db.run(`
          DELETE FROM produtos
          WHERE id = 2
          `)

          await db.exec(`
             INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES
             ("Mouse", "Eletronico", "5", "50.00")
            `)
};

criarBanco();
