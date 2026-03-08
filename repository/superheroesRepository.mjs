// repository/superheroesRepository.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import SuperheroesDataSource from './superheroesDataSource.mjs';
import Superheroe from '../models/superheroe.mjs'; // <-- Importamos el modelo

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class SuperheroesFileRepository extends SuperheroesDataSource {
    constructor() {
        super();
        this.filePath = path.join(__dirname, '../superheroes.txt'); // Apuntamos a la raíz donde está el txt
    }

    obtenerTodos() {
        // Leemos el archivo sincrónicamente
        const data = fs.readFileSync(this.filePath, 'utf-8');
        const parsedData = JSON.parse(data); 

        // Mapeamos el array de objetos crudos a instancias de Superheroe
        return parsedData.map(hero => new Superheroe(
            hero.id,
            hero.nombreSuperheroe,
            hero.nombreReal,
            hero.nombreSociedad,
            hero.edad,
            hero.planetaOrigen,
            hero.debilidad,
            hero.poder,
            hero.habilidadEspecial,
            hero.aliado,
            hero.enemigo
        ));
    }
}