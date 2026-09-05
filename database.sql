CREATE TABLE IF NOT EXISTS Users (
idUser SERIAL PRIMARY KEY ,
cedula VARCHAR(255) UNIQUE NOT NULL,
nombre VARCHAR(255) NOT NULL,
apellido VARCHAR(255)NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
clave VARCHAR(255) NOT NULL,
rol INT DEFAULT 3 CHECK(rol BETWEEN 1 AND 3) NOT NULL,
telefono INT NOT NULL
);
CREATE TABLE IF NOT EXISTS trainer (
idTrainer SERIAL PRIMARY KEY ,
idUser INT NOT NULL,
CONSTRAINT fk_idUser
	FOREIGN KEY (idUser)
	REFERENCES Users(idUser)
);

CREATE TABLE IF NOT EXISTS categoria(
idCategoria SERIAL PRIMARY KEY ,
cantMax INT DEFAULT 20 CHECK(cantMax BETWEEN 1 AND 30) NOT NULL,
nombreCat VARCHAR(255) NOT NULL,
idTrainer int NOT NULL,
CONSTRAINT fk_idTrainer
	FOREIGN KEY (idTrainer)
	REFERENCES trainer(idTrainer)
);

CREATE TABLE IF NOT EXISTS player(
idPlayer SERIAL PRIMARY KEY NOT NULL,
fechaNac DATE NOT NULL,
peso FLOAT CHECK(peso BETWEEN 1 AND 200) NOT NULL,
altura FLOAT NOT NULL,
posicion VARCHAR(255) NOT NULL,
numero INT NOT NULL,
idUser INT NOT NULL,
idCategoria INT NOT NULL,
CONSTRAINT fk_idUser
	FOREIGN KEY (idUser)
	REFERENCES Users(idUser),
CONSTRAINT fk_idCategoria
	FOREIGN KEY (idCategoria)
	REFERENCES categoria(idCategoria)
);


CREATE TABLE IF NOT EXISTS asistencia (
    idAsistencia SERIAL PRIMARY KEY,
    idPlayer INT REFERENCES player(idPlayer),
    fecha DATE NOT NULL,
    presente BOOLEAN DEFAULT TRUE,
    motivoAusencia VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS partidos (
    idPartido SERIAL PRIMARY KEY,
    idCategoria INT REFERENCES categoria(idCategoria),
    rival VARCHAR(255) NOT NULL,
    fechaHora TIMESTAMP NOT NULL,
    condicion VARCHAR(50) CHECK (condicion IN ('local', 'visitante')),
    golesFavor INT DEFAULT 0,
    golesContra INT DEFAULT 0
);

SELECT * From Users;

