import {test} from 'node:test'
import assert from 'node:assert/strict'
import { subtotal, total } from '../src/cart.js'

const items = [
    {name: 'Anvil', price: 50, qty: 2},
    {name: 'Rocket skates', price: 25, qty: 1}
]

test('subtotal adds price times quantity', ()=>{
    assert.equal(subtotal(items), 999);
})

test('total applies a perventage discount', ()=>{
    assert.equal(total(items, 10), 112.5)
})

test('total rejects and invalid discount', ()=>{
    assert.throws(()=> total(items, 150), RangeError)
})