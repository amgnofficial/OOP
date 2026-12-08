class Wallet {
  private owner: string;
  private balance: number;

  constructor(owner: string, balance: number) {
    this.owner = owner;
    this.balance = balance;
  }

  getOwner(): string {
    return this.owner;
  }

  getBalance(): number {
    return this.balance;
  }

  withdraw(amount: number): boolean {
    if (amount <= 0 || amount > this.balance) return false;
    this.balance -= amount;
    return true;
  }

  deposit(amount: number): boolean {
    if (amount <= 0) return false;
    this.balance += amount;
    return true;
  }
}

class Agent {
  private name: string;
  private open: boolean;
  private floatAmount: number = 0;

  constructor(name: string, open: boolean) {
    this.name = name;
    this.open = open;
  }

  getName(): string {
    return this.name;
  }

  isOpen(): boolean {
    return this.open;
  }

  getFloat(): number {
    return this.floatAmount;
  }

  receiveCash(amount: number): void {
    this.floatAmount += amount;
  }
}

class FeePolicy {
  computeFee(amount: number): number {
    const onePercentCeil = Math.ceil(amount * 0.01);
    return Math.max(100, onePercentCeil);
  }
}

class Notifier {
  sendSms(recipient: string, message: string): void {
    console.log(`SMS to ${recipient}: ${message}`);
  }
}

class Receipt {
  private customer: Wallet;
  private agent: Agent;
  private amount: number;
  private fee: number;

  constructor(customer: Wallet, agent: Agent, amount: number, fee: number) {
    this.customer = customer;
    this.agent = agent;
    this.amount = amount;
    this.fee = fee;
  }

  describe(): string {
    return `${this.customer.getOwner()} cashed out ${this.amount} FCFA at ${this.agent.getName()}, fee ${this.fee} FCFA`;
  }
}

class CashOutService {
  private fees: FeePolicy;
  private notifier: Notifier;

  constructor(fees: FeePolicy, notifier: Notifier) {
    this.fees = fees;
    this.notifier = notifier;
  }

  cashOut(customer: Wallet, agent: Agent, amount: number): Receipt | undefined {
    if (!agent.isOpen()) {
      return undefined;
    }
    const fee = this.fees.computeFee(amount);
    const totalDebit = amount + fee;
    const paid = customer.withdraw(totalDebit);
    if (!paid) {
      return undefined;
    }
    agent.receiveCash(amount);
    if (amount >= 100000) {
      this.notifier.sendSms(customer.getOwner(), `cash-out of ${amount} FCFA`);
    }
    return new Receipt(customer, agent, amount, fee);
  }
}

const awa = new Wallet("Awa", 200000);
const kiosk = new Agent("Kiosk Médina", true);
const closed = new Agent("Kiosk Plateau", false);
const service = new CashOutService(new FeePolicy(), new Notifier());

console.log(service.cashOut(awa, kiosk, 20000)?.describe());
console.log(service.cashOut(awa, closed, 5000)?.describe());
console.log(service.cashOut(awa, kiosk, 150000)?.describe());
console.log(service.cashOut(awa, kiosk, 50000)?.describe());
console.log(awa.getBalance(), kiosk.getFloat());
