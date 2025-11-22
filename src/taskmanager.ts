import UserService, { CreateUserInput } from "./user-service";








console.log("Task Manager Application");

let user1:CreateUserInput={
    name:"Sithum",
    age:23,
    email:"sithum@example.com"}

const userService=new UserService();


(async () => {
    try{
        const userId=await userService.createUser(user1);
        console.log("User created with ID:",userId);
    }catch(error){
        console.error("Error creating user:",error);
    }
})();