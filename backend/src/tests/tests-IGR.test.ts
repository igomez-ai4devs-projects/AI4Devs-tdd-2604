import { validateCandidateData } from '../application/validator';

/**
 * Tests unitarios para la historia de usuario:
 *   US-01 — Register candidate's basic data
 *
 * La lógica de negocio de los datos básicos del candidato reside en
 * `validateCandidateData` (capa de aplicación). Es una función pura, por lo
 * que estos tests no requieren mocks: validan directamente las reglas de los
 * criterios de aceptación de la US-01.
 *
 * Convención: cada bloque/test indica entre [AC] a qué criterio de aceptación
 * de la US-01 corresponde.
 */

// Helper para construir un candidato válido y sobreescribir solo lo necesario
// en cada caso. Mantiene los tests legibles y centrados en el campo bajo prueba.
const validCandidate = (overrides: Record<string, any> = {}) => ({
  firstName: 'Ana',
  lastName: 'García',
  email: 'ana.garcia@example.com',
  ...overrides,
});

describe('US-01 — Register candidate basic data (validateCandidateData)', () => {
  // [AC] "Given a form with valid first name, last name and email ... the candidate is created"
  describe('Happy path', () => {
    it('acepta un candidato con first name, last name y email válidos', () => {
      expect(() => validateCandidateData(validCandidate())).not.toThrow();
    });

    it('acepta un candidato con todos los campos opcionales válidos (phone y address)', () => {
      const data = validCandidate({
        phone: '612345678',
        address: 'Calle Mayor 1',
      });
      expect(() => validateCandidateData(data)).not.toThrow();
    });
  });

  // [AC] "First name and last name are mandatory: between 2 and 100 characters,
  //       letters only (accents and ñ allowed)."
  describe('First name', () => {
    it('rechaza un candidato sin first name', () => {
      const data = validCandidate({ firstName: undefined });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('rechaza un first name vacío', () => {
      const data = validCandidate({ firstName: '' });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('rechaza un first name demasiado corto (menos de 2 caracteres)', () => {
      const data = validCandidate({ firstName: 'A' });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('rechaza un first name demasiado largo (más de 100 caracteres)', () => {
      const data = validCandidate({ firstName: 'A'.repeat(101) });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('rechaza un first name con números o símbolos', () => {
      expect(() =>
        validateCandidateData(validCandidate({ firstName: 'Ana123' })),
      ).toThrow('Invalid name');
      expect(() =>
        validateCandidateData(validCandidate({ firstName: 'Ana_García' })),
      ).toThrow('Invalid name');
    });

    it('acepta un first name con acentos y ñ', () => {
      expect(() =>
        validateCandidateData(validCandidate({ firstName: 'Begoña' })),
      ).not.toThrow();
      expect(() =>
        validateCandidateData(validCandidate({ firstName: 'José Ángel' })),
      ).not.toThrow();
    });

    // Casos límite de longitud (2 y 100 son válidos)
    it('acepta un first name en el límite inferior de longitud (2 caracteres)', () => {
      expect(() =>
        validateCandidateData(validCandidate({ firstName: 'Jo' })),
      ).not.toThrow();
    });

    it('acepta un first name en el límite superior de longitud (100 caracteres)', () => {
      expect(() =>
        validateCandidateData(validCandidate({ firstName: 'A'.repeat(100) })),
      ).not.toThrow();
    });
  });

  // [AC] mismas reglas que first name aplicadas a last name
  describe('Last name', () => {
    it('rechaza un candidato sin last name', () => {
      const data = validCandidate({ lastName: undefined });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('rechaza un last name demasiado corto (menos de 2 caracteres)', () => {
      const data = validCandidate({ lastName: 'G' });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('rechaza un last name con caracteres no permitidos', () => {
      const data = validCandidate({ lastName: 'García2' });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });

    it('acepta un last name con acentos y ñ', () => {
      expect(() =>
        validateCandidateData(validCandidate({ lastName: 'Núñez' })),
      ).not.toThrow();
    });
  });

  // [AC] "Email is mandatory and must have a valid format."
  describe('Email', () => {
    it('rechaza un candidato sin email', () => {
      const data = validCandidate({ email: undefined });
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });

    it('rechaza un email vacío', () => {
      const data = validCandidate({ email: '' });
      expect(() => validateCandidateData(data)).toThrow('Invalid email');
    });

    it.each([
      'plainaddress',
      'missing-at.example.com',
      'missing-domain@',
      '@missing-local.com',
      'spaces in@email.com',
      'no-tld@example',
    ])('rechaza un email con formato inválido: "%s"', (email) => {
      expect(() => validateCandidateData(validCandidate({ email }))).toThrow(
        'Invalid email',
      );
    });

    it.each([
      'ana.garcia@example.com',
      'a@b.co',
      'first.last+tag@sub.domain.org',
    ])('acepta un email con formato válido: "%s"', (email) => {
      expect(() =>
        validateCandidateData(validCandidate({ email })),
      ).not.toThrow();
    });
  });

  // [AC] "Phone is optional; if provided, it must follow the Spanish format
  //       (starts with 6, 7 or 9 and has 9 digits)."
  describe('Phone (optional)', () => {
    it('acepta un candidato sin phone', () => {
      expect(() => validateCandidateData(validCandidate())).not.toThrow();
    });

    it.each(['612345678', '712345678', '912345678'])(
      'acepta un phone con formato español válido: "%s"',
      (phone) => {
        expect(() =>
          validateCandidateData(validCandidate({ phone })),
        ).not.toThrow();
      },
    );

    it.each([
      '512345678', // no empieza por 6, 7 o 9
      '61234567', // 8 dígitos
      '6123456789', // 10 dígitos
      '+34612345678', // prefijo internacional no permitido
      '61234567a', // contiene letras
    ])('rechaza un phone con formato inválido: "%s"', (phone) => {
      expect(() => validateCandidateData(validCandidate({ phone }))).toThrow(
        'Invalid phone',
      );
    });
  });

  // [AC] "Address is optional, with a maximum of 100 characters."
  describe('Address (optional)', () => {
    it('acepta un candidato sin address', () => {
      expect(() => validateCandidateData(validCandidate())).not.toThrow();
    });

    it('acepta una address en el límite de longitud (100 caracteres)', () => {
      expect(() =>
        validateCandidateData(validCandidate({ address: 'A'.repeat(100) })),
      ).not.toThrow();
    });

    it('rechaza una address demasiado larga (más de 100 caracteres)', () => {
      expect(() =>
        validateCandidateData(validCandidate({ address: 'A'.repeat(101) })),
      ).toThrow('Invalid address');
    });
  });

  // [AC] "Given an invalid field ... I receive 400 with a descriptive error message."
  // La validación lanza un Error con mensaje; la capa de rutas lo traduce a un 400.
  describe('Error reporting', () => {
    it('lanza un Error (no un valor cualquiera) cuando un dato es inválido', () => {
      expect(() =>
        validateCandidateData(validCandidate({ email: 'invalid' })),
      ).toThrow(Error);
    });

    it('valida el first name antes que el email (orden de validación determinista)', () => {
      // Con ambos campos inválidos, el primer error reportado es el del nombre.
      const data = validCandidate({ firstName: '', email: 'invalid' });
      expect(() => validateCandidateData(data)).toThrow('Invalid name');
    });
  });
});
