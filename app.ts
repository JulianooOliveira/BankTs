import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
peopleAccount.deposit(50)
peopleAccount.deposit(100)
console.log('Depositando:\n', peopleAccount.getBalance)
peopleAccount.withdraw(20)
console.log('Sacando:\n', peopleAccount.getBalance)

const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
companyAccount.getLoan(5000)

console.log(companyAccount)