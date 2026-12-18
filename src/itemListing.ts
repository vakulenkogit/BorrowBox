export function validateItemListing(item: ItemListing): string[] {
    const errors: string[] = [];

    if (!item.title.trim()) {
        errors.push("Введіть назву речі");
    }

    if (!item.description.trim()) {
        errors.push("Введіть опис речі");
    }

    if (!item.category.trim()) {
        errors.push("Оберіть категорію");
    }

    if (!item.location.trim()) {
        errors.push("Вкажіть місцезнаходження речі");
    }

    if (!item.availableFrom || !item.availableTo) {
    errors.push("Вкажіть період доступності речі");
} else {
    const startDate = new Date(item.availableFrom);
    const endDate = new Date(item.availableTo);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        errors.push("Некоректний формат дати");
    } else if (startDate > endDate) {
        errors.push("Дата початку не може бути пізнішою за дату завершення");
    }
}
    return errors;
}