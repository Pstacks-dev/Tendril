import {db} from '../server/src/config/db.js';
try{await db.migrate.latest({directory:'./database/migrations'});console.log('Migrations applied.')}catch(e){console.error(e);process.exitCode=1}finally{await db.destroy()}
