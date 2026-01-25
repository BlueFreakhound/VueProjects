import { describe, expect, test } from 'vitest'
import { addArray, sum } from '../../composables/sum'

// test('la suma de 1 + 2 es 3', () => {   
//     const a = 1;
//     const b = 2;
//     const resultado = sum(a,b);
//     expect(resultado).toBe(a + b);
//     //   if (sum(1,2) !== 3){
//     //     throw new Error("la suma no es correcta");
//     //   }
// })

//grupos de pruebas
describe('Pruebas de sumas', () => {
test("test addArray 1 -> return suma array",  () => {
    const variable : number[]  = [1, 2, 3, 4];
    const resultadoArray = addArray(variable);
    let sumaArray = 0;
    variable.forEach(element => {
        sumaArray += element;
    });
    expect(resultadoArray).toBe(sumaArray);
})

test("test addArray 2 -> return 0",  () => {
   const variable : number[]  = [];
    const resultadoArray = addArray(variable);
    expect(resultadoArray).toBe(0);
})
})



