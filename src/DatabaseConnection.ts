import mysql from 'mysql2/promise';
import { ResultSetHeader,RowDataPacket } from 'mysql2/promise';

export const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'taskmanager',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export async function selectQuery<T extends RowDataPacket>(sql:string , params:unknown[]):Promise<T[]>{
    try{
        const [rows]=await pool.execute<T[]>(sql,params);
        return rows;
    }catch(error){
        console.error("Query stopped due to an error :",error);
        throw error;
    }
} 

export async function insertQuery(sql:string,params:unknown[]):Promise<number | null>{
    try {
        const [result]=await pool.execute<ResultSetHeader>(sql,params);
        console.log(result)
        return result.insertId;
    }catch(error){
        console.error("Insert Query stopped due to an error :",error);
        throw error;
    }
}



