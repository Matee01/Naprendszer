CREATE DATABASE IF NOT EXISTS naprendszer CHARACTER SET utf8mb4;
USE naprendszer;
CREATE TABLE IF NOT EXISTS bolygo_tipusok (tipus_id INT AUTO_INCREMENT PRIMARY KEY, tipus_neve VARCHAR(255) NOT NULL);
CREATE TABLE IF NOT EXISTS bolygok (bolygo_id INT AUTO_INCREMENT PRIMARY KEY, neve VARCHAR(255) NOT NULL, tipus_id INT NOT NULL, tomeg FLOAT NOT NULL, egyenlitori_sugar FLOAT NOT NULL, holdak_szama INT NOT NULL, nap_tavolsag FLOAT NOT NULL, fold_tavolsag FLOAT NOT NULL, leiras TEXT NOT NULL, kep_url VARCHAR(2048), FOREIGN KEY(tipus_id) REFERENCES bolygo_tipusok(tipus_id));
INSERT IGNORE INTO bolygo_tipusok VALUES (1,'Föld típusú bolygó'),(2,'Gázóriás'),(3,'Jégóriás'),(4,'Törpebolygó');
INSERT IGNORE INTO bolygok VALUES
(1,'Merkúr',1,.055,.383,0,.39,.61,'A Naphoz legközelebbi bolygó.',NULL),
(2,'Vénusz',1,.815,.949,0,.72,.28,'A Földhöz hasonló méretű bolygó.',NULL),
(3,'Föld',1,1,1,1,1,0,'Az egyetlen ismert hely, ahol élet van.',NULL),
(4,'Mars',1,.107,.533,2,1.52,.52,'A vörös bolygó.',NULL),
(5,'Jupiter',2,317.8,11.209,79,5.2,4.2,'A Naprendszer legnagyobb bolygója.',NULL),
(6,'Szaturnusz',2,95.16,9.449,82,9.58,8.58,'Híres a gyűrűiről.',NULL),
(7,'Uránusz',3,14.536,4.007,27,19.2,18.2,'A tengelye erősen megdőlt.',NULL),
(8,'Neptunusz',3,17.147,3.883,14,30.05,29.05,'Távoli jégóriás.',NULL);
