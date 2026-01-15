import { menuTemplate } from "./menuTemplate.js";

function generateMenuText(items, prefix = '') {
    let result = '';

    items.forEach((item, index) => {
        const number = prefix ? `${prefix}.${index + 1}` : `${index + 1}`;
        result += `${number}. ${item.label}\n`;

        if (item.children && item.children.length > 0) {
            result += generateMenuText(item.children, number);
        }
    });

    return result;
}

function downloadMenu() {
    const menuText = generateMenuText(menuTemplate);

    const blob = new Blob([menuText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.txt';
    a.click();
    URL.revokeObjectURL(url);

    console.log('Data.txt faylı yükləndi!');
}

downloadMenu();