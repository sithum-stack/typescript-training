// interface User{
//     id:number,
//     name:string,
//     email:string,
//     age:number,
// }

// type CreateUserInput= Omit<User,"id">

// function createUser(input:CreateUserInput):User{
//     return {
//         id:Math.floor(Math.random() * (10000 - 1)) + 1,
//         ...input
//     };
// }

// function getUserEmail(user:User):string{
//     return user.email;
// }