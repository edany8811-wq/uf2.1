export function readIntegerID(id) {
    if (!Number.isInteger(id)) {
        return null;
    }
    return id;
}

export function validateProduct(product) {
    if (product.name.trim() === "" || !product.name) {
        errors.push("O nome do produto não pode estar vazio.")
    }
    if (!product.price || product.price <= 0) {
        errors.push("O preço do produto deve ser maior que 0.")
    }
    if (product.category.trim() === "" || !product.category) {
        errors.push("A categoria do produto não pode estar vazia.")
    }
    return errors;
}