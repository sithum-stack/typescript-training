interface Entity{
    id:number,
}

class Repository<T extends Entity>{
    private array:T[]=[];
    add(item:T):void{
        this.array.push(item);
    }

    getAll():T[]{
        return this.array;
    }

    getById(id:number){
        return this.array.find(item=> item.id ===id);
    }
}

let userRepository=new Repository<User>();
userRepository.add({id:1,name:"sithum",email:"sthmudara@gmail.com",age:23});