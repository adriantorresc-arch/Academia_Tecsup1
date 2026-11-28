const express = require('express');

const mysql=require("mysql2");
const app = express()
app.use("/css", express.static(__dirname + "/css"));
app.use("/img", express.static(__dirname + "/img"));
app.use("/js", express.static(__dirname + "/js"));
app.use("/galeria", express.static(__dirname + "/galeria"));
app.use(express.static(__dirname));

let conexion=mysql.createConnection({
    host: process.env.MYSQLHOST,
    port: process.env.MYSQLPORT,
    database: process.env.MYSQLDATABASE,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD
});
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:false}))

app.get('/', function(req, res){
  res.sendFile(__dirname + '/index.html')
})
app.post('/validar', function(req, res){
  const datos=req.body;
  console.log(datos);
  let nombres=datos.nombres;
  let direction=datos.direction;
  let correo=datos.correo;
  let comentarios=datos.comentarios;

  let registrar= "INSERT INTO datos (Nombre, Direccion, Correo, Comentarios) VALUES ('"+nombres+"','"+direction+"','"+correo+"','"+comentarios+"')"
conexion.query(registrar, function(error){
    if (error) {
        throw error;
    }else{
        //console.log("Datos almacenados correctamente");
        res.send(`
            <script>
                alert("Datos enviados correctamente");
                window.location.href="/";
            </script>
            `);
        }
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Servidor creado en puerto " + PORT);
});

app.post('/login', function(req, res) {
  const usuario = req.body.usuario;
  const password = req.body.password;

  const consulta = "SELECT * FROM tecsup_data WHERE Usuario = ? AND Contraseña = ?";
  conexion.query(consulta, [usuario, password], function(error, resultados) {
    if (error) {
      throw error;
    }

    if (resultados.length > 0) {
      res.send(`
        <script>
          alert("Bienvenido, ${usuario}");
          window.location.href="/index.html";
        </script>
      `);
    } else {
      res.send(`
        <script>
          alert("Usuario o contraseña incorrectos");
          window.location.href="/login.html";
        </script>
      `);
    }
  });
});
