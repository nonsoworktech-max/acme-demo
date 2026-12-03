export function subtotal(items){
    return items.reduce((sum, item)=>
        sum + item.price * item.qty, 0
)}


export function total(items, discountPercent = 0){
    if (discountPercent < 0 || discountPercent > 100){
        throw new RangeError('discountPercent must be between 0 and 100')
    }

    return Math.round(subtotal(items) * (100 - discountPercent)) / 100;
}

