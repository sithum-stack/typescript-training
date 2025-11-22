import { BADNAME } from "dns";

class BackAccount{
    public balance:number;
    private accountNumber:number;


    constructor(balance:number,accountNumber:number){
        this.balance=balance;
        this.accountNumber=accountNumber;
    }
    verifyPin(pinInput:number):boolean{
        return pinInput== 1234;
    }

    public deposit(amount:number):boolean{
        this.balance+=amount;
        /*return true if the balance is updated in the database as well*/
        return true;
    }

    public withdraw(amount:number,token:number):boolean{
        this.balance-=amount;
        //verify token then issue
        //
        if(token=1234){
            try{
                console.log('database operattion success');
                return true

            }catch(err){
                console.log('database operation failed');
                return false;
            }
        }

    }
}

class SavingsAccount extends BackAccount{
    private interestRate:number=1.23;

    calculateInterest():number{
        /*first see the latest date interest was deposited
        then get from that day get the fraction for the number of years and then according to that number calculate the 
        interest
        */
       return (this.balance * this.interestRate);
    }
}

