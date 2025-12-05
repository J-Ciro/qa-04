import { AccountValidator } from '../accountValidator';

describe('AccountValidator - Particiones Equivalentes y Valores Límite', () => {
  
  describe('PARTICIONES EQUIVALENTES', () => {
    
    // Mostrando el USO CORRECTO de particiones equivalentes
    
    test('Partición 1: Edades menores de 18 (inválidas) - EJEMPLO CORRECTO', () => {
      // Esta partición incluye edades de 0 a 17
      const testCases = [
        { age: 0, expectedValid: false },
        { age: 10, expectedValid: false },
        { age: 17, expectedValid: false }, // Valor límite inferior
      ];
      
      testCases.forEach(({ age, expectedValid }) => {
        const result = AccountValidator.isValidAgeForAccount(age);
        expect(result.isValid).toBe(expectedValid);
        expect(result.message).toContain('mayor de 18');
      });
    });
    
    test('Partición 2: Edades entre 18 y 65 (válidas) - EJEMPLO CORRECTO', () => {
      // Esta partición incluye edades de 18 a 65
      const testCases = [
        { age: 18, expectedValid: true }, // Valor límite inferior
        { age: 30, expectedValid: true }, // Valor medio representativo
        { age: 65, expectedValid: true }, // Valor límite superior
      ];
      
      testCases.forEach(({ age, expectedValid }) => {
        const result = AccountValidator.isValidAgeForAccount(age);
        expect(result.isValid).toBe(expectedValid);
        expect(result.message).toContain('válida');
      });
    });
    
    test('Partición 3: Edades mayores de 65 (inválidas) - EJEMPLO CORRECTO', () => {
      // Esta partición incluye edades de 66 en adelante
      const testCases = [
        { age: 66, expectedValid: false }, // Valor límite superior
        { age: 70, expectedValid: false },
        { age: 100, expectedValid: false },
      ];
      
      testCases.forEach(({ age, expectedValid }) => {
        const result = AccountValidator.isValidAgeForAccount(age);
        expect(result.isValid).toBe(expectedValid);
        expect(result.message).toContain('máxima');
      });
    });
    
    // Mostrando el NO USO o USO INCORRECTO de particiones equivalentes
    
    test('EJEMPLO INCORRECTO: No usar particiones equivalentes (pruebas aleatorias)', () => {
      // ❌ MAL: Probando valores al azar sin seguir particiones
      const randomAges = [5, 19, 22, 33, 68, 70];
      let passedCount = 0;
      
      randomAges.forEach(age => {
        try {
          AccountValidator.isValidAgeForAccount(age);
          passedCount++;
        } catch (e) {
          // Algunas pasan, otras fallan - cobertura inconsistente
        }
      });
      
      // Este enfoque no garantiza cobertura completa
      // Podríamos estar omitiendo valores límite críticos
      console.log('Pruebas aleatorias pasadas: ${passedCount}/${randomAges.length}');
      
      // DEMOSTRACIÓN: Falla en detectar casos límite
      // No probamos el valor 18 (límite inferior válido)
      // No probamos el valor 65 (límite superior válido)
      expect(passedCount).toBeLessThan(randomAges.length);
    });
  });
  
  describe('VALORES LÍMITE (Boundary Value Analysis)', () => {
    
    // Mostrando el USO CORRECTO de valores límite
    
    test('Valores límite alrededor del mínimo (17, 18, 19) - EJEMPLO CORRECTO', () => {
      // Estrategia: probar en los límites y justo después
      
      // Límite inferior inválido
      const result17 = AccountValidator.isValidAgeForAccount(17);
      expect(result17.isValid).toBe(false);
      expect(result17.message).toContain('mayor de 18');
      
      // Límite inferior válido
      const result18 = AccountValidator.isValidAgeForAccount(18);
      expect(result18.isValid).toBe(true);
      expect(result18.message).toContain('válida');
      
      // Justo después del límite válido
      const result19 = AccountValidator.isValidAgeForAccount(19);
      expect(result19.isValid).toBe(true);
    });
    
    test('Valores límite alrededor del máximo (64, 65, 66) - EJEMPLO CORRECTO', () => {
      // Estrategia: probar justo antes, en, y justo después del límite
      
      // Justo antes del límite superior
      const result64 = AccountValidator.isValidAgeForAccount(64);
      expect(result64.isValid).toBe(true);
      
      // Límite superior válido
      const result65 = AccountValidator.isValidAgeForAccount(65);
      expect(result65.isValid).toBe(true);
      expect(result65.message).toContain('válida');
      
      // Límite superior inválido
      const result66 = AccountValidator.isValidAgeForAccount(66);
      expect(result66.isValid).toBe(false);
      expect(result66.message).toContain('máxima');
    });
    
    test('Valores límite para casos extremos - EJEMPLO CORRECTO', () => {
      // Probando valores especiales y extremos
      
      // Valor negativo (caso especial)
      const resultNegative = AccountValidator.isValidAgeForAccount(-1);
      expect(resultNegative.isValid).toBe(false);
      expect(resultNegative.message).toContain('negativa');
      
      // Edad 0 (caso especial)
      const resultZero = AccountValidator.isValidAgeForAccount(0);
      expect(resultZero.isValid).toBe(false);
      
      // Edad muy alta
      const resultHigh = AccountValidator.isValidAgeForAccount(150);
      expect(resultHigh.isValid).toBe(false);
    });
    
    // Mostrando el NO USO de valores límite
    
    test('EJEMPLO INCORRECTO: No probar valores límite (solo valores medios)', () => {
      // ❌ MAL: Solo probar valores "normales" del medio
      const middleValues = [25, 35, 45, 55];
      let allValid = true;
      
      middleValues.forEach(age => {
        const result = AccountValidator.isValidAgeForAccount(age);
        if (!result.isValid) {
          allValid = false;
        }
      });
      
      // Todas estas edades son válidas, pero...
      // ¿Qué pasa con los casos límite?
      // ¿Estamos seguros de que 65 es válido y 66 no?
      expect(allValid).toBe(true);
      
      // DEMOSTRACIÓN: Este test pasa pero no valida los casos críticos
      console.log('⚠️  Este test pasa pero no valida casos límite críticos');
      console.log('❌ No prueba edad 17 (debería fallar)');
      console.log('❌ No prueba edad 18 (debería pasar)');
      console.log('❌ No prueba edad 65 (debería pasar)');
      console.log('❌ No prueba edad 66 (debería fallar)');
    });
  });
  
  describe('Pruebas de integración y escenarios reales', () => {
    
    test('Escenario 1: Usuario adolescente intenta abrir cuenta', () => {
      const age = 16;
      const result = AccountValidator.validateAccountAge(age);
      expect(result).toBe('Debe ser mayor de 18 años');
    });
    
    test('Escenario 2: Adulto joven abre cuenta', () => {
      const age = 25;
      const result = AccountValidator.validateAccountAge(age);
      expect(result).toBe('Edad válida para abrir cuenta');
    });
    
    test('Escenario 3: Persona en límite de edad abre cuenta', () => {
      const age = 65;
      const result = AccountValidator.validateAccountAge(age);
      expect(result).toBe('Edad válida para abrir cuenta');
    });
    
    test('Escenario 4: Persona mayor intenta abrir cuenta', () => {
      const age = 70;
      const result = AccountValidator.validateAccountAge(age);
      expect(result).toBe('La edad máxima permitida es 65 años');
    });
    
    test('Validación de tipo de dato: edad decimal', () => {
      // TypeScript ayuda pero podemos forzar el tipo
      const age = 25.5 as unknown as number;
      const result = AccountValidator.isValidAgeForAccount(age);
      expect(result.isValid).toBe(false);
      expect(result.message).toBe('La edad debe ser un número entero');
    });
  });
  
  describe('Comparación visual entre enfoques', () => {
    
    test('Tabla comparativa: Enfoque correcto vs incorrecto', () => {
      console.log('\n=== COMPARACIÓN DE ENFOQUES ===');
      console.log('\n✅ ENFOQUE CORRECTO (Particiones + Valores Límite):');
      console.log('| Rango        | Valores a probar        | Resultado esperado |');
      console.log('|--------------|-------------------------|-------------------|');
      console.log('| < 18         | 0, 10, 17               | Inválido          |');
      console.log('| 18-65        | 18, 30, 65              | Válido            |');
      console.log('| > 65         | 66, 70, 100             | Inválido          |');
      console.log('| Casos especiales | -1, 25.5           | Inválido          |');
      
      console.log('\n❌ ENFOQUE INCORRECTO (Pruebas aleatorias):');
      console.log('| Edades probadas | 5, 19, 22, 33, 68, 70 |');
      console.log('| Problemas       |                        |');
      console.log('| - Omite 18 (límite crítico)             |');
      console.log('| - Omite 65 (límite crítico)             |');
      console.log('| - Cobertura incompleta                  |');
      
      console.log('\n📊 RESUMEN:');
      console.log('- Particiones: Agrupan casos similares (3 grupos claros)');
      console.log('- Valores límite: Prueban fronteras donde ocurren errores');
      console.log('- Combinación: Máxima cobertura con mínimo esfuerzo');
      
      expect(true).toBe(true); // Solo para que el test pase
    });
  });
});