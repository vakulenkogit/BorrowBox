export interface RegistrationData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export function validateRegistration(data: RegistrationData): string[] {
    const errors: string[] = [];

    if (!data.firstName.trim()) {
        errors.push("Введіть ім'я");
    }

    if (!data.lastName.trim()) {
        errors.push("Введіть прізвище");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        errors.push("Некоректна електронна адреса");
    }

    if (data.password.length < 8) {
        errors.push("Пароль повинен містити щонайменше 8 символів");
    }

    if (!data.confirmPassword) {
        errors.push("Підтвердіть пароль");
    } else if (data.password !== data.confirmPassword) {
        errors.push("Паролі не збігаються");
    }

    return errors;
}
