import { RowDataPacket } from "mysql2";
import { insertQuery, pool,selectQuery } from "./DatabaseConnection";

interface User extends RowDataPacket{
    id:number;
    name:string;
    age:number;
    email:string;
}
export type CreateUserInput=Omit<User,"id">;

export type UpdateUserInput=Omit<User,"id">;

 class UserService{

    async createUser(input: CreateUserInput):Promise<User|null>{

        const sql:string='INSERT INTO user (username, email,age) VALUES (?, ?,?)';
        const insertparams=[input.name, input.email,input.age];
    
        const id =await insertQuery(sql,insertparams);
        
        //get the user back from the database
        const selectsql="select * from user where id=?";
        const slctParams=[id];
        const tempUsers:User[]=await selectQuery(selectsql,slctParams);
        return tempUsers.length>0?tempUsers[0]:null ;

    }

     async updateUser(id:number,input:UpdateUserInput):Promise<void>{
        const [result]= await pool.execute(
            'UPDATE USER set name=?,email=?,age=? where id=?',[input.name,input.email,input.age,id]
        );
        
     }
        
    }


export default UserService;