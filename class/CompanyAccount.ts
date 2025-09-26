import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number) {
    super(name, accountNumber)
  }

  getLoan = (loanValue: number): number => {
    if (this.validateStatus()) {
      this.balance = this.getBalance() + loanValue
      return this.balance
    }

    throw new Error('Conta inativa, não é possível realizar empréstimo.')
  }
}
