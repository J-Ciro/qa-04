export class AccountValidator {
  /**
   * Valida si una edad es válida para abrir una cuenta bancaria
   * @param age Edad del solicitante
   * @returns true si la edad es válida, false en caso contrario
   */
  static isValidAgeForAccount(age: number): { isValid: boolean; message: string } {
    // Validación de tipo de dato
    if (!Number.isInteger(age)) {
      return { isValid: false, message: 'La edad debe ser un número entero' };
    }
    
    if (age < 0) {
      return { isValid: false, message: 'La edad no puede ser negativa' };
    }
    
    // VALORES LÍMITE y PARTICIONES EQUIVALENTES
    // Partición 1: Edades inválidas (menores de 18) - Clase de equivalencia
    if (age < 18) {
      return { isValid: false, message: 'Debe ser mayor de 18 años' };
    }
    
    // Partición 2: Edades válidas (18-65) - Clase de equivalencia
    if (age >= 18 && age <= 65) {
      return { isValid: true, message: 'Edad válida para abrir cuenta' };
    }
    
    // Partición 3: Edades inválidas (mayores de 65) - Clase de equivalencia
    return { isValid: false, message: 'La edad máxima permitida es 65 años' };
  }
  
  /**
   * Valida la edad y retorna mensaje detallado
   */
  static validateAccountAge(age: number): string {
    const result = this.isValidAgeForAccount(age);
    return result.message;
  }
}