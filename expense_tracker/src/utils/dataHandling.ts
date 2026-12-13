interface DataItem {
    id: number;
    value: number;
    color: string;
    category: string;
}

interface CategoryColor {
    category: string;
    color: string;
}

export function getUniqueCategories(items: DataItem[]): CategoryColor[] {
    const uniqueMap = new Map<string, CategoryColor>();

    for (const item of items) {
        if (!uniqueMap.has(item.category)) {
        uniqueMap.set(item.category, {
            category: item.category,
            color: item.color,
        });
        }
    }

    return Array.from(uniqueMap.values());
}