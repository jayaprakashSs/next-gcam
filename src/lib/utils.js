export function formatDate(date) {
    return new Date(date).toLocaleDateString();
}

export function truncate(str, length) {
    return str.length > length ? str.substring(0, length) + '...' : str;
}

export function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}
