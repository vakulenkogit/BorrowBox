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

    return errors;
}