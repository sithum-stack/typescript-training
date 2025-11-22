export {};
interface Success<T> {
    type:"success",
    data:T,
}

interface Error{
    type:"Error";
    message:string;
    code:number;
}

type Response<T>=Success<T>|Error;  

function isSuccess<T>(res: Response<T>): res is Success<T>{
    return res.type==="success";
}

function handleResponse<T>(response: Response<T>):
void{
    if(isSuccess(response)){
        console.log(response.data);
    }else{
        console.log("Error:",response.message,response.code);
    }
}

