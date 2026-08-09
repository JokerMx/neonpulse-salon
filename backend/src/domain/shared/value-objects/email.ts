export class Email {
  private constructor(private readonly _valor: string) {}

  private static readonly REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  static crear(valor: string): Email {
    const normalizado = valor.trim().toLowerCase();
    if (!Email.REGEX.test(normalizado)) {
      throw new Error(`Email inválido: ${valor}`);
    }
    return new Email(normalizado);
  }

  get valor(): string {
    return this._valor;
  }

  normalizar(): string {
    return this._valor;
  }

  equals(other: Email): boolean {
    return this._valor === other._valor;
  }
}
