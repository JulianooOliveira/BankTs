export abstract class DioAccount {
  private name: string
  private readonly accountNumber: number
  private balance: number = 0
  private status: boolean = true

  constructor(name: string, accountNumber: number) {
    this.name = name
    this.accountNumber = accountNumber
  }

  getName = (): string => {
    return this.name
  }

  deposit = (depositValue: number): number => {
    if (this.validateStatus()) {
      this.balance += depositValue
      return this.balance
    }

    throw new Error('Conta inativa');
  }

  withdraw = (withdrawValue: number): number => {
    if (this.validateStatus() && this.getBalance() >= withdrawValue) {
      this.balance -= withdrawValue
      return this.balance
    }

    throw new Error("Saldo indisponível para saque")
  }

  getBalance = (): number => {
    return this.balance
  }

  validateStatus = (): boolean => {
    if (this.status) {
      return this.status
    }

    throw new Error('Conta inválida')
  }
}
